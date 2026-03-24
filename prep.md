# 🎯 AI & Generative AI — Interview Prep Cheat Sheet

> A high-level, rapid-review guide covering every major concept from your notes. Skim before the interview, deep-dive where needed.

---

## 1. Artificial Intelligence (AI) — Foundation

| Aspect | Key Point |
|---|---|
| **What** | Machines performing tasks requiring human intelligence — reasoning, perception, decision-making |
| **Traditional AI** | Rule-based, IF-THEN logic, deterministic, brittle, can't handle unseen scenarios |
| **Modern AI** | Probabilistic, data-driven, learns patterns from data, adapts to new situations |
| **Real-world** | Google Maps (route optimization), Voice Assistants (NLP), Recommendation Systems (Netflix, Spotify) |

**Interview Tip:** *"AI evolved from hand-coded rules to statistical learning — the key shift is from explicit programming to learning patterns from data."*

---

## 2. Machine Learning (ML) — Learning from Data

ML is a **subset of AI** where algorithms learn patterns from data without being explicitly programmed.

### Three Learning Paradigms

| Paradigm | Data | Goal | Example |
|---|---|---|---|
| **Supervised** | Labeled (input-output pairs) | Predict outcomes | Spam detection, house price prediction |
| **Unsupervised** | Unlabeled | Discover hidden patterns | Customer segmentation, anomaly detection |
| **Reinforcement** | Reward signals | Maximize cumulative reward | Game AI (AlphaGo), robotics |

### Key ML Concepts to Know
- **Bias-Variance Tradeoff** — Underfitting (high bias) vs Overfitting (high variance)
- **Regularization** — L1 (Lasso), L2 (Ridge) to prevent overfitting
- **Cross-Validation** — K-fold split to evaluate model generalization
- **Feature Engineering** — Creating/selecting the right input features
- **Common Algorithms** — Linear Regression, Decision Trees, Random Forest, SVM, KNN

---

## 3. Deep Learning (DL) — Neural Networks at Scale

DL is a **subset of ML** using neural networks with many layers.

### DL vs Traditional ML
| | Traditional ML | Deep Learning |
|---|---|---|
| Features | Manual feature engineering | Automatic feature extraction |
| Data Needs | Works with less data | Needs massive datasets |
| Compute | CPU sufficient | GPU/TPU required |

### Neural Network Architecture
```
Input Layer → Hidden Layers (processing) → Output Layer
```
- **Neurons** — Processing units receiving weighted inputs
- **Weights** — Connection strengths (this is what the network learns)
- **Activation Functions** — ReLU, Sigmoid, Tanh, Softmax (introduce non-linearity)

### How Learning Works
1. **Forward Propagation** — Data flows through network, prediction is made
2. **Loss Function** — Measures error (MSE for regression, Cross-Entropy for classification)
3. **Backpropagation** — Calculates gradient of error w.r.t. each weight
4. **Gradient Descent** — Updates weights: `new_weight = old_weight - lr × gradient`

### Three Pillars of DL Success
1. **Big Data** — Millions/billions of examples
2. **Compute Power** — GPUs (50-100× faster than CPU for matrix ops)
3. **Algorithmic Advances** — Adam optimizer, Dropout, Batch Normalization, ResNets

---

## 4. RNN/LSTM → Transformers Evolution

### RNNs & LSTMs (Sequential Models)
**Purpose:** Handle sequential data (text, time-series, speech)

**Three Critical Problems:**
1. ⚠️ **Slow Training** — Sequential processing, can't parallelize
2. ⚠️ **Vanishing Gradients** — Forgets long-range context
3. ⚠️ **Scaling Bottleneck** — Can't scale to billions of parameters

**LSTM** improved on RNNs with forget/input/output gates, but still couldn't solve the fundamental sequential bottleneck.

### Transformers — The Revolution
> Paper: *"Attention Is All You Need"* (Vaswani et al., 2017)

| Feature | RNN | Transformer |
|---|---|---|
| Processing | Sequential (1 token at a time) | **Parallel (all tokens at once)** |
| Long-range context | Degrades over distance | **Equal attention to all positions** |
| Training speed | Slow | **Orders of magnitude faster** |
| Context window | ~50-100 tokens | **32K-128K+ tokens** |

---

## 5. Self-Attention — The Core Mechanism

Self-attention lets each word "look at" every other word to understand context.

### How It Works (Q-K-V)
1. For each word, create **Query (Q)**, **Key (K)**, **Value (V)** vectors
2. Compute attention scores: `Score = Q · K` (dot product)
3. Apply **Softmax** → attention weights (probabilities summing to 1)
4. Weighted sum of **Values** → contextualized word representation

### Multi-Head Attention
- Multiple attention heads run in parallel (typically 8-16)
- Each head captures different relationships (grammar, semantics, position)

**Interview Example:** *"In 'The bank refused the loan because it was suspicious,' self-attention correctly links 'it' to 'loan' by giving 'loan' the highest attention weight."*

---

## 6. Generative AI & LLMs

### Generative AI
- **Creates new content** (text, images, code) vs Traditional AI that classifies/predicts
- Trained via **self-supervised learning** + **RLHF** (Reinforcement Learning from Human Feedback)

### Large Language Models (LLMs)
Massive transformer-based models trained on enormous text datasets.

**Three Technical Processes:**
1. **Tokenization** — Text → numerical tokens
2. **Embedding** — Tokens → high-dimensional vectors capturing meaning
3. **Prediction** — Next token prediction based on context

**Three-Stage Training:**
1. **Pre-training** — Unsupervised on massive data (most expensive)
2. **Fine-tuning** — Supervised on task-specific data
3. **RLHF** — Human feedback to align outputs with preferences

**Key LLMs:** GPT-4 (OpenAI), Gemini (Google), Claude (Anthropic), LLaMA (Meta), Mistral

### Important Concepts
- **Hallucination** — Model generates plausible but incorrect information
- **Temperature** — Controls randomness (0 = deterministic, 1 = creative)
- **Top-p (Nucleus Sampling)** — Controls diversity by limiting token probability mass
- **Context Window** — Maximum tokens model can process at once
- **Transfer Learning** — Pre-trained models fine-tuned for specific tasks

---

## 7. Prompt Engineering

### Core Techniques

| Technique | Description | When to Use |
|---|---|---|
| **Zero-shot** | No examples provided | Simple, well-defined tasks |
| **Few-shot** | 2-10 examples included | Nuanced tasks needing specific format |
| **Chain-of-Thought (CoT)** | "Think step by step" | Complex reasoning, math, logic |
| **Role-based** | Assign expert persona | Specialized domain responses |

### RACE Framework
- **R**ole — Assign a persona
- **A**ction — Specify the task clearly
- **C**ontext — Provide background information
- **E**xpectation — Define output format/constraints

### Key Parameters
| Parameter | Purpose | Low Value | High Value |
|---|---|---|---|
| **Temperature** | Randomness | Factual, consistent | Creative, varied |
| **Top-p** | Diversity | Conservative | More diverse |
| **Max tokens** | Response length | Short | Long |

---

## 8. Advanced Prompting (for RAG Systems)

| Technique | How It Works | Benefit |
|---|---|---|
| **Self-Consistency** | Generate N responses → majority vote | More reliable answers |
| **Generated Knowledge** | LLM generates background knowledge first → then answers | Fills retrieval gaps |
| **ReAct** | Reasoning (Thought) + Acting (Tool use) loop | Multi-step problem solving |
| **Program-Aided** | Generate code to solve problem | Precise calculations |

---

## 9. RAG — Retrieval Augmented Generation

RAG = **Retrieval** (find relevant docs) + **Generation** (LLM answers using those docs)

### Why RAG?
- ✅ Reduces hallucinations by grounding in real documents
- ✅ Provides up-to-date and domain-specific knowledge
- ✅ Enables source citations

### RAG Pipeline
```
        OFFLINE                              ONLINE
┌──────────────────┐            ┌─────────────────────────┐
│ Documents        │            │ User Query              │
│   ↓              │            │   ↓                     │
│ Chunking         │            │ Embed Query             │
│   ↓              │            │   ↓                     │
│ Embedding        │            │ Vector Search (Top-K)   │
│   ↓              │            │   ↓                     │
│ Vector DB Store  │            │ LLM + Retrieved Context │
└──────────────────┘            │   ↓                     │
                                │ Answer + Sources        │
                                └─────────────────────────┘
```

### Key Components
- **Chunking** — Split docs into semantic pieces (300-1000 tokens, 10-20% overlap)
- **Embeddings** — Convert text to vectors (OpenAI `text-embedding-3`, Sentence-BERT, Cohere)
- **Vector DB** — Pinecone, Weaviate, ChromaDB, FAISS, Qdrant, Milvus
- **Retrieval** — Similarity search, MMR (diversity), hybrid search (BM25 + semantic)
- **Re-ranking** — Second-stage scoring for precision

### Advanced RAG Patterns
- **HyDE** — Generate hypothetical answer, use its embedding for retrieval
- **Query Expansion** — Multiple query variations for broader coverage
- **Multi-Stage Retrieval** — Fast broad retrieval → re-rank top results

---

## 10. LangChain — Building LLM Applications

LangChain is a **framework** for building applications powered by LLMs.

### Core Components
| Component | Purpose |
|---|---|
| **Document Loaders** | Load data from PDFs, web, DBs, etc. |
| **Text Splitters** | Chunk documents for processing |
| **Embeddings** | Convert text to vectors |
| **Vector Stores** | Store and search embeddings |
| **Chains** | Sequence of LLM operations |
| **Memory** | Maintain conversation context |
| **Agents** | LLMs that decide which tools to use |
| **Tools** | Functions agents can call |

### LCEL (LangChain Expression Language)
- Modern way to compose chains using pipe operator `|`
- Everything is a **Runnable** with `invoke()`, `batch()`, `stream()`
- Example: `prompt | llm | output_parser`

### Memory Types
- **ConversationBufferMemory** — Stores full history
- **ConversationSummaryMemory** — Summarizes older messages
- **ConversationBufferWindowMemory** — Last K messages only
- **VectorStoreBackedMemory** — Semantic search over past conversations

### RAG with LangChain
```python
# Simplified RAG chain
retriever = vectorstore.as_retriever(search_kwargs={"k": 3})
qa_chain = RetrievalQA.from_chain_type(llm=llm, retriever=retriever)
result = qa_chain.invoke({"query": "What is RAG?"})
```

---

## 11. LangGraph — Agentic Workflows

LangGraph extends LangChain for **stateful, graph-based** agent workflows.

### Why LangGraph over LangChain?
| LangChain | LangGraph |
|---|---|
| Linear chains | **Graph-based** (cycles, branches) |
| Stateless | **Stateful** (shared state across nodes) |
| No built-in loops | **Supports iteration** and self-correction |
| Fixed paths | **Conditional routing** |

### Core Concepts
- **State** — Shared data object flowing through the graph (TypedDict or Pydantic)
- **Nodes** — Python functions that read state, do work, return updates
- **Edges** — Connections between nodes (normal or conditional)
- **Conditional Edges** — Route based on state (if/else branching)
- **Checkpointing** — Save/restore state for persistence

### When to Use LangGraph
- ✅ Multi-step research agents
- ✅ Self-correcting workflows
- ✅ Human-in-the-loop approval systems
- ✅ Multi-agent coordination
- ✅ Complex data analysis pipelines

---

## 12. AI Agents — Autonomous Decision Makers

An AI Agent = **LLM + Tools + Memory + Planning**

### Agent Architecture
```
User Query → Agent (LLM Brain)
                ↓
        Decide which tool to use
                ↓
        Execute tool → Get result
                ↓
        Decide: Done? or Need more tools?
                ↓
        Final Answer
```

### Key Patterns
- **ReAct** — Reason (Thought) → Act (Tool) → Observe (Result) → Repeat
- **Plan-and-Solve** — Plan steps first, then execute sequentially
- **Self-Reflection** — Agent critiques its own output and improves
- **Multi-Agent** — Multiple specialized agents collaborating

### Self-Adapting Agents
- **Quality Tiers** — Speed → Standard → High Quality → Deep Thought
- **Feedback Loop** — User feedback adjusts agent behavior dynamically
- Routes through different processing levels based on user satisfaction scores

---

## 13. Model Context Protocol (MCP)

MCP is an **open-source protocol** that standardizes how AI systems connect to external tools and data.

### Architecture
```
MCP Host (e.g., Claude Desktop)
  └── MCP Client (connection manager)
        └── MCP Server (exposes capabilities)
              ├── Tools (executable functions)
              ├── Resources (data access)
              └── Prompts (pre-defined templates)
```

### Key Points
- **JSON-RPC 2.0** protocol format
- **Transport**: STDIO (local) or SSE (remote/HTTP)
- **Benefits**: Build once, use across any AI app (standardized integration)
- Think of it as **"USB-C for AI"** — one universal connector

---

## 14. n8n — Workflow Automation

n8n is a **visual workflow automation platform** (open-source, self-hostable).

### Core Concepts
- **Workflows** — Automated task sequences
- **Nodes** — Individual task units (400+ pre-built)
- **Triggers** — Start workflows (Cron, Webhook, Event, Manual)
- **Connections** — Data flow between nodes

### Execution Patterns
- **Sequential** — Nodes execute one after another
- **Parallel** — Independent nodes run simultaneously
- **Branching** — Conditional routing (Switch node)
- **Looping** — Iterate over arrays

### Key Node Types
- **HTTP Request** — Call any REST API
- **Webhook** — Receive external data
- **Code Node** — Custom JavaScript/Python
- **Database Nodes** — MySQL, PostgreSQL, MongoDB
- **App Nodes** — Slack, Gmail, Google Sheets, etc.

---

## 15. Quick-Fire Q&A — Top Interview Questions

### Fundamentals
**Q: What's the difference between AI, ML, and DL?**
> AI ⊃ ML ⊃ DL. AI is the broadest field (machines mimicking intelligence). ML is learning from data without explicit programming. DL uses deep neural networks for automatic feature extraction.

**Q: Explain supervised vs unsupervised learning.**
> Supervised = labeled data, predict outputs (classification/regression). Unsupervised = unlabeled data, discover hidden patterns (clustering/dimensionality reduction).

### Transformers & LLMs
**Q: Why did Transformers replace RNNs?**
> Parallel processing (not sequential), no vanishing gradients, global context via self-attention, and massive scalability for training on trillion-token datasets.

**Q: What is self-attention?**
> A mechanism where each token computes attention scores with all other tokens using Query-Key-Value vectors, producing context-aware representations.

**Q: What is hallucination and how to reduce it?**
> When LLMs generate plausible but factually incorrect outputs. Reduce via: RAG (grounding in real docs), lower temperature, fine-tuning, prompt constraints.

### RAG
**Q: Explain the RAG pipeline.**
> Offline: chunk documents → embed → store in vector DB. Online: embed query → search similar vectors → pass top-K chunks + query to LLM → generate grounded answer.

**Q: What is chunking and why does it matter?**
> Splitting documents into smaller pieces for retrieval precision. Too large = diluted relevance. Too small = lost context. Sweet spot: 300-1000 tokens with 10-20% overlap.

### LangChain & Agents
**Q: What is an AI Agent?**
> An LLM that autonomously decides which tools to use, executes them, observes results, and iterates until the task is complete. Core pattern: ReAct (Reason + Act).

**Q: LangChain vs LangGraph?**
> LangChain = linear chains, good for simple pipelines. LangGraph = graph-based with state, loops, and conditional branching — designed for complex agentic workflows.

**Q: What is MCP?**
> Model Context Protocol — a standardized, open-source protocol for connecting AI models to external tools and data sources. Uses JSON-RPC 2.0 with STDIO or SSE transport.

---

## 🧠 Concept Map

```
AI
├── Machine Learning
│   ├── Supervised (Classification, Regression)
│   ├── Unsupervised (Clustering, Dimensionality Reduction)
│   └── Reinforcement Learning
│
├── Deep Learning
│   ├── Neural Networks (Forward/Backprop, Gradient Descent)
│   ├── CNNs (Image processing)
│   ├── RNNs/LSTMs (Sequential, but limited)
│   └── Transformers ⭐ (Self-Attention, Parallel processing)
│
└── Generative AI
    ├── LLMs (GPT, Gemini, Claude, LLaMA)
    ├── Prompt Engineering (Zero/Few-shot, CoT, RACE)
    ├── RAG (Retrieval + Generation)
    └── AI Agents
        ├── LangChain (Chains, Memory, Tools)
        ├── LangGraph (Stateful graphs, Conditional routing)
        ├── MCP (Standardized tool integration)
        └── n8n (Visual workflow automation)
```

---

*Last updated: March 3, 2026 | Good luck with your interview! 🚀*
