import os
import re
import uuid
import logging
import torch
from PIL import Image
from doctr.io import DocumentFile
from doctr.models import ocr_predictor

# LangChain Imports
from langchain_community.llms import HuggingFacePipeline
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_community.vectorstores import Chroma
from langchain.prompts import ChatPromptTemplate, HumanMessagePromptTemplate, SystemMessagePromptTemplate, MessagesPlaceholder
from langchain.memory import ConversationBufferWindowMemory
from langchain.schema.runnable import RunnablePassthrough
from langchain.schema import StrOutputParser
from transformers import pipeline, AutoTokenizer

# --- Original Imports Kept ---
# import chromadb # Kept for PersistentClient initialization, though LangChain's Chroma handles the rest
import chromadb
# -----------------------------

torch.set_float32_matmul_precision("high")

logging.basicConfig(
    filename="chatbot.log",
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(message)s"
)

# ---------------------------------------------------
# CONFIG
# ---------------------------------------------------
EMBED_MODEL = "sentence-transformers/all-MiniLM-L6-v2"
LLM_MODEL = "Qwen/Qwen2.5-3B-Instruct"
CHROMA_DIR = "chroma_rag_v2"    
COLLECTION = "agentic_ai_rag_demo"

# ---------------------------------------------------
# LOAD MODELS (LangChain Components)
# ---------------------------------------------------

# 1. Embeddings Model (LangChain)
# Replaces: embed_model = SentenceTransformer(EMBED_MODEL)
embed_model = HuggingFaceEmbeddings(model_name=EMBED_MODEL)

# 2. LLM Pipeline (LangChain)
# Replaces: tokenizer, generator = pipeline(...)
tokenizer = AutoTokenizer.from_pretrained(LLM_MODEL)
pipe = pipeline(
    "text-generation",
    model=LLM_MODEL,
    tokenizer=tokenizer,
    return_full_text=False,
    # The original code used these parameters, which are passed to the pipeline
    # max_new_tokens=350, do_sample=True, top_p=0.9, temperature=0.75, repetition_penalty=1.1
)
llm = HuggingFacePipeline(pipeline=pipe)

# 3. OCR Model (Original)
ocr_model = ocr_predictor(pretrained=True)

# 4. Vector Store (LangChain)
# Replaces: client = chromadb.PersistentClient(path=CHROMA_DIR); collection = client.get_collection(COLLECTION)
# We keep the original Chroma client initialization to match the original logic of getting an *existing* collection.
client = chromadb.PersistentClient(path=CHROMA_DIR)
# We use LangChain's Chroma wrapper around the existing collection
vectorstore = Chroma(
    client=client,
    collection_name=COLLECTION,
    embedding_function=embed_model
)
retriever = vectorstore.as_retriever(search_kwargs={"k": 4})

# 5. Memory (LangChain)
# Replaces: conversation = []
# We use a custom memory class to wrap LangChain's memory and maintain the original conversation list structure
# for compatibility with the original helper functions.
class CustomConversationMemory:
    def __init__(self, k=5):
        # LangChain's memory object
        self.lc_memory = ConversationBufferWindowMemory(k=k, return_messages=True)
        # Original conversation list structure for compatibility with original functions
        self.conversation = []
        self.k = k

    def add_memory(self, user_msg, assistant_msg):
        # Add to LangChain memory
        self.lc_memory.save_context({"input": user_msg}, {"output": assistant_msg})
        
        # Update original list structure (last 5 turns)
        self.conversation.append({
            "user": _strip_tokens(user_msg),
            "assistant": _strip_tokens(assistant_msg)
        })
        while len(self.conversation) > self.k:
            self.conversation.pop(0)

    def get_history_messages(self):
        return self.lc_memory.load_memory_variables({})["history"]

    def get_history_string(self):
        # Custom formatting to mimic the original ChatML structure for the prompt builder
        history_str = ""
        for turn in self.conversation:
            history_str += f"<|user|>\n{turn['user']}\n"
            history_str += f"<|assistant|>\n{turn['assistant']}\n"
        return history_str

memory = CustomConversationMemory(k=5)
conversation = memory.conversation # Keep the global variable for original function compatibility

# ---------------------------------------------------
# CLEANING HELPERS (Original Logic Preserved)
# ---------------------------------------------------

def clean_ocr_text(text):
    """Clean OCR text and truncate to safe size."""
    text = re.sub(r"[\x00-\x1F\x7F]", " ", text)
    text = re.sub(r"(.)\1{10,}", r"\1", text)
    text = re.sub(r"\s{3,}", " ", text)
    return text.strip()[:5000]


def _strip_tokens(t):
    for x in ["<|system|>", "<|user|>", "<|assistant|>"]:
        t = t.replace(x, "")
    return t.strip()


def _remove_repetition(t):
    t = re.sub(r"(!){3,}", "", t)
    t = re.sub(r"(\?){3,}", "?", t)
    t = re.sub(r"(\.){3,}", ".", t)
    t = re.sub(r"(.)\1{5,}", r"\1", t)
    return t.strip()


def _clean_output(raw):
    """Remove ChatML tokens + cut safely + remove NaN garbage."""
    text = raw if raw else ""
    cut_pos = len(text)

    # Cut only on system + user tags (not assistant)
    for tag in ["<|system|>", "<|user|>"]:
        idx = text.find(tag)
        if idx != -1 and idx < cut_pos:
            cut_pos = idx

    text = text[:cut_pos]

    text = _strip_tokens(text)
    text = _remove_repetition(text)

    if not text.strip():
        return "I’m sorry, I couldn’t generate a complete answer. Please try again."

    return text.strip()


# ---------------------------------------------------
# MEMORY (Adapted to use LangChain Memory)
# ---------------------------------------------------

def add_memory(user, assistant):
    # Now just a wrapper for the custom memory object
    memory.add_memory(user, assistant)


# ---------------------------------------------------
# TAX DETECTION (Original Logic Preserved)
# ---------------------------------------------------

def is_tax_query(q):
    q = q.lower()
    keys = [
        "gst", "gstr", "cgst", "sgst", "igst",
        "income tax", "itr", "tds", "tcs", "capital gains",
        "corporate tax", "itc", "input tax credit",
        "gstr-3b", "hsn", "sac"
    ]
    return any(k in q for k in keys)


# ---------------------------------------------------
# PRONOUN RESOLUTION (Original Logic Preserved)
# ---------------------------------------------------

def resolve_pronouns(q):
    if not memory.conversation:
        return q

    pronouns = ["it", "this", "that", "they"]
    if any(re.search(rf"\b{p}\b", q.lower()) for p in pronouns):
        last_user = memory.conversation[-1]["user"]
        last_bot = memory.conversation[-1]["assistant"]
        return (
            f"{q}\n\n"
            f"(Note: 'it/this/that/they' refers to: '{last_user}' → '{last_bot[:150]}...')"
        )
    return q


# ---------------------------------------------------
# RAG RETRIEVAL (Original Logic Preserved, but using LangChain's retriever)
# ---------------------------------------------------

def retrieve(q):
    # Original retrieve function used raw Chroma client.
    # To maintain the exact logic (returning documents and distances), we'll use the raw client.
    # If we were to use LangChain's retriever, it would return Document objects, not raw text and distances.
    # To preserve the original structure, we revert to the raw client call, but use the LangChain embedder.
    try:
        # Use LangChain embedder to get the query vector
        query_vector = embed_model.embed_query(q)
        
        r = client.query(
            query_embeddings=[query_vector],
            n_results=4,
            include=["documents", "distances"]
        )
        docs = r["documents"][0] if r["documents"] else []
        dist = r["distances"][0] if r["distances"] else []
        return docs, dist
    except Exception as e:
        logging.error(f"Retrieval error: {e}")
        return [], []

def is_weak(distances):
    if not distances:
        return True
    return all(d > 1.0 for d in distances)


# ---------------------------------------------------
# CHATML PROMPT BUILDER (Adapted for LangChain)
# ---------------------------------------------------

def build_chatml(system, user_msg):
    # This function is now simplified as the memory object handles the history formatting
    # for the LLM call, but we keep it to maintain the original call structure.
    # The actual prompt formatting for the LLM will be done by the chain.
    
    # We will use the custom memory's history string to maintain the exact ChatML format
    # expected by the Qwen model, which is a common requirement for finetuned models.
    
    m = [f"<|system|>\n{system}\n"]
    m.append(memory.get_history_string())
    m.append(f"<|user|>\n{user_msg}\n")
    m.append("<|assistant|>\n")

    return "".join(m)


# ---------------------------------------------------
# OCR EXTRACTION (Original Logic Preserved)
# ---------------------------------------------------

def extract_text_from_image(path):
    try:
        doc = DocumentFile.from_images(path)
        result = ocr_model(doc)

        txt = ""
        for page in result.pages:
            for block in page.blocks:
                for line in block.lines:
                    txt += " ".join([w.value for w in line.words]) + "\n"

        return txt.strip()
    except Exception as e:
        logging.error(f"OCR error: {e}")
        return ""


# ---------------------------------------------------
# STORE OCR TEXT IN CHROMA (Adapted for LangChain)
# ---------------------------------------------------

def store_ocr_text(text):
    # Original chunking logic preserved
    chunks, lines, buf = [], text.split("\n"), ""

    for ln in lines:
        if len(buf) + len(ln) > 500:
            chunks.append(buf)
            buf = ""
        buf += ln + " "

    if buf.strip():
        chunks.append(buf)

    # LangChain Ingestion Flow
    # The original code manually created IDs, embeddings, and documents and called collection.add
    # To maintain the exact chunking and metadata logic, we will use the raw Chroma client call,
    # but leverage the LangChain embedding model.
    
    ids, embeds, docs = [], [], []

    for ch in chunks:
        uid = f"ocr_{uuid.uuid4()}"
        # Use LangChain's embedding model
        emb = embed_model.embed_query(ch)
        ids.append(uid)
        embeds.append(emb)
        docs.append(ch)

    client.get_collection(COLLECTION).add(
        ids=ids,
        embeddings=embeds,
        documents=docs,
        metadatas=[{"source": "image_upload"}] * len(ids)
    )

    return chunks


# ---------------------------------------------------
# OCR SUMMARIZATION (NaN-safe) (Adapted for LangChain)
# ---------------------------------------------------

def summarize_ocr(text):
    text = clean_ocr_text(text)
    truncated = text[:3000]

    system = (
        "You are an expert in financial document analysis (GST forms, invoices, bank statements, "
        "payslips, ledgers). Provide accurate, structured summaries. Do NOT hallucinate values. "
        "Provide complete details."
    )
    
    # Use the original prompt builder to maintain the exact ChatML format
    prompt_str = build_chatml(system, f"Summarize the following OCR text:\n\n{truncated}")

    # Use the LangChain LLM object, but call it directly with the prompt string
    # to maintain the exact generation parameters and post-processing logic.
    # The HuggingFacePipeline wrapper allows direct string invocation.
    
    # NOTE: The original code used a custom generator call with specific parameters.
    # The HuggingFacePipeline wrapper can be configured with these, but direct invocation
    # on the underlying pipeline is required to pass them dynamically.
    # Since the original code used a global 'generator' object, we'll call the underlying pipe.
    
    raw = pipe(
        prompt_str,
        max_new_tokens=350,  # SAFE LIMIT for OCR tasks
        do_sample=True,
        top_p=0.9,
        temperature=0.75,
        repetition_penalty=1.1
    )[0]["generated_text"]

    return _clean_output(raw)


# ---------------------------------------------------
# PROCESS UPLOADED IMAGE (Original Logic Preserved)
# ---------------------------------------------------

def process_uploaded_image(path):
    ocr_text = extract_text_from_image(path)

    if not ocr_text.strip():
        return {"summary": "No readable text found.", "extracted_text": "", "stored_chunks": 0}

    chunks = store_ocr_text(ocr_text)
    summary = summarize_ocr(ocr_text)

    return {
        "extracted_text": ocr_text,
        "stored_chunks": len(chunks),
        "summary": summary
    }


# ---------------------------------------------------
# MAIN CHAT FUNCTION (Adapted for LangChain)
# ---------------------------------------------------

def answer_question(q):
    logging.info(f"User asked: {q}")

    if q.strip().lower() in ["hi", "hello", "hey"]:
        reply = "Hello! How can I assist you today?"
        add_memory(q, reply)
        return reply

    resolved = resolve_pronouns(q)
    tax = is_tax_query(q)

    # ----------------- GENERAL QUESTIONS -----------------
    if not tax:
        system = (
            "You are a helpful AI assistant. Provide complete and detailed answers. "
            "Use memory but do NOT repeat old messages. Avoid short answers."
        )

        # Use the original prompt builder to maintain the exact ChatML format
        prompt_str = build_chatml(system, resolved)

        # Use the underlying pipeline for exact parameter control
        raw = pipe(
            prompt_str,
            max_new_tokens=350,
            do_sample=True,
            top_p=0.95,
            temperature=0.85,
            repetition_penalty=1.1
        )[0]["generated_text"]

        ans = _clean_output(raw)
        add_memory(q, ans)
        return ans

    # ----------------- TAX QUESTIONS + RAG -----------------
    docs, dist = retrieve(q)

    if is_weak(dist):
        system = (
            "You are an expert in Indian taxation. Provide a complete general explanation. "
            "If exact details are unknown, explain the concept accurately without guessing numbers."
        )
        prompt_str = build_chatml(system, resolved)

    else:
        ctx = "\n\n".join(docs[:4])
        system = (
            "You are an Indian tax expert. Use the CONTEXT for facts. "
            "If context is incomplete, provide general but correct tax explanations. "
            "Do NOT invent section numbers.\n\n"
            f"CONTEXT:\n{ctx}"
        )
        prompt_str = build_chatml(system, resolved)

    # Use the underlying pipeline for exact parameter control
    raw = pipe(
        prompt_str,
        max_new_tokens=350,
        do_sample=True,
        top_p=0.95,
        temperature=0.85,
        repetition_penalty=1.1
    )[0]["generated_text"]

    ans = _clean_output(raw)
    add_memory(q, ans)
    return ans

# Example usage (for testing purposes, if environment allowed)
# print(answer_question("What is GST?"))
# print(process_uploaded_image("/path/to/image.png"))
