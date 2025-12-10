# AI & Generative AI Exam Study Guide

This guide is synthesized from your notes on AI Fundamentals, Generative AI, RAG, and Prompt Engineering. Use this to review key concepts and examples.

---

## 🛑 Topic 1: Artificial Intelligence Foundations

### 1. Traditional AI vs. Generative AI
| Feature | Traditional AI | Generative AI |
| :--- | :--- | :--- |
| **Goal** | Classify, specific task, analyze | Create new content, generate, synthesis |
| **Output** | Labels, Decisions, Probabilities | Text, Images, Code, Audio |
| **Example** | Spam Filter, Netflix Recs | ChatGPT, Midjourney, Copilot |
| **Distinction** | "Is this a cat?" | "Draw a cat in space." |

### 2. Machine Learning Paradigms
*   **Supervised Learning**: Learning from labeled data (Input $\to$ Output).
    *   *Example*: Email Spam Detection (Label: Spam/Not Spam), House Price Prediction.
*   **Unsupervised Learning**: Finding hidden patterns in unlabeled data.
    *   *Example*: Customer Segmentation (Clustering), Anomaly Detection.
*   **Reinforcement Learning (RL)**: Learning via trial & error (Reward/Penalty).
    *   *Example*: AlphaGo, Robot walking, Game playing AI.

### 3. Deep Learning Components
*   **Neural Networks**: Layers of nodes mimicking the human brain.
*   **Activation Functions**: Introduce non-linearity (e.g., ReLU, Sigmoid).
*   **Backpropagation**: The core algorithm for learning (minimizing error by adjusting weights).

---

## 🤖 Topic 2: Large Language Models (LLMs) & Architecture

### 1. The Transformer Architecture
*   **Revolutionary Step**: Replaced RNNs/LSTMs (which processed sequentially). Transformers process data in **parallel**.
*   **Key Paper**: "Attention Is All You Need" (2017).
*   **Self-Attention Mechanism**: Allows the model to look at *all* words in a sentence simultaneously to understand context.
    *   *Example*: In "The animal didn't cross the street because **it** was too tired", attention helps the model know "**it**" refers to "animal", not "street".

### 2. Key Terms
*   **Tokenization**: Breaking text into pieces (tokens). 1 token $\approx$ 0.75 words.
*   **Embeddings**: Converting text into list of numbers (vectors) where similar meanings are close.
    *   *Concept*: "King" - "Man" + "Woman" $\approx$ "Queen".
*   **Context Window**: The limit of text a model can process at once (e.g., 8k, 128k tokens).
*   **Parameters**: The internal variables (weights) learned during training (e.g., 7B, 70B, 175B).

---

## 🎨 Topic 3: Generative AI Concepts

### 1. Types of GenAI Models
*   **Text-to-Text**: GPT-4, Claude, Gemini, Llama 3.
*   **Text-to-Image**: DALL-E 3, Midjourney, Stable Diffusion.
*   **Text-to-Code**: GitHub Copilot, CodeGeeX.

### 2. Controlling Output (Hyperparameters)
*   **Temperature**: Controls randomness/creativity.
    *   *Low (0.2)*: Factual, deterministic (Good for coding/math).
    *   *High (0.8+)*: Creative, random (Good for brainstorming/poetry).
*   **Hallucinations**: When an LLM confidently generates false information.

### 3. Training Stages
1.  **Pre-training**: Learning language patterns from massive internet data (expensive).
2.  **Fine-tuning**: Adapting to specific tasks (e.g., medical advice, coding).
3.  **RLHF**: Reinforcement Learning from Human Feedback (aligning with human values/safety).

---

## ✍️ Topic 4: Prompt Engineering

### 1. Core Techniques
*   **Zero-Shot**: Asking without examples.
    *   *Prompt*: "Translate 'Hello' to Spanish."
*   **Few-Shot**: Providing examples to guide the model.
    *   *Prompt*: "Convert to JSON. Input: Name: John -> Output: {'name': 'John'}. Input: Name: Mary -> Output: ..."
*   **Chain-of-Thought (CoT)**: Asking the model to "think step-by-step". Drastically improves reasoning for math/logic.

### 2. Frameworks
*   **C.R.A.F.T.**: Context, Role, Action, Format, Target.
    *   *Usage*: A checklist to ensure your prompt is robust and well-structured.

---

## 🔍 Topic 5: RAG (Retrieval Augmented Generation)

### 1. Why RAG?
Standard LLMs have cut-off dates and no private knowledge. **RAG** connects LLMs to *your* live data.

### 2. The RAG Pipeline
1.  **Ingestion**: Read PDFs/Docs.
2.  **Chunking**: Split text into small pieces (e.g., 500 tokens).
3.  **Embedding**: Convert chunks to vectors using an Embedding Model.
4.  **Vector DB**: Store vectors (e.g., Pinecone, ChromaDB).
5.  **Retrieval**: User queries $\to$ Find top 'k' similar chunks.
6.  **Generation**: Send (User Query + Retrieved Chunks) to LLM.

### 3. RAG vs Fine-Tuning
*   **RAG**: Best for accessing up-to-date facts, specific documents, and reducing hallucinations.
*   **Fine-Tuning**: Best for changing the *style*, *tone*, or specific *format* of the model's output.

---

## ✅ Practice Questions to Test Yourself

1.  **Explain the difference between Supervised and Unsupervised learning with one example each.**
2.  **Why did Transformers replace RNNs for modern language modeling?** (Hint: Parallelism vs Sequential).
3.  **What is the role of 'Temperature' in LLM generation? If you are building a code generator, would you use high or low temperature?**
4.  **Describe the process of RAG in 3 simple steps.**
5.  **Write a 'Few-Shot' prompt to classify movie reviews as Positive/Negative.**

---
*Good luck with your exam preparation!*
