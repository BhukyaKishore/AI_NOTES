# Comprehensive AI & Generative AI Q&A - Batch 5 (Advanced & Exams)

## 1. n8n Workflow Architecture (Source: n8n.md)

### Q601: What is the primary purpose of n8n?
**Answer:**
n8n is a low-code/no-code workflow automation platform designed to connect disparate applications, automate tasks, and orchestrate complex processes with a visual interface.

### Q602: List the three main deployment options for n8n.
**Answer:**
n8n Cloud (managed), Self-Hosted (Docker/Kubernetes), and Desktop (though less common for production).

### Q603: What are "Nodes" in n8n?
**Answer:**
Individual units that perform specific tasks (like making an API call, transforming data, or sending an email) within a workflow.

### Q604: Describe the function of a "Trigger Node".
**Answer:**
It starts the execution of a workflow. Workflows must have at least one trigger (e.g., Webhook, Schedule, or Event).

### Q605: What is a "Webhook Trigger"?
**Answer:**
A trigger that generates a unique URL. The workflow starts immediately whenever an external service sends an HTTP request (POST/GET) to that URL.

### Q606: How does data flow between nodes in n8n?
**Answer:**
Data flows as JSON objects. The output of one node becomes the input of the next connected node(s).

### Q607: What is the difference between "Sequential" and "Parallel" execution in n8n?
**Answer:**
Sequential means nodes run one after another. Parallel execution happens when a node has multiple outputs connected to different branches, which process simultaneously (or independently).

### Q608: How does n8n handle arrays of items (multiple items)?
**Answer:**
n8n automatically iterates through arrays. If a node receives 10 items, subsequent nodes (by default) will run 10 times, once for each item.

### Q609: What is the "Set Node" used for?
**Answer:**
To create, modify, or filter fields in the JSON data items flowing through the workflow.

### Q610: What is the "Code Node"?
**Answer:**
A node that allows you to write custom JavaScript (or Python) to perform complex data transformations not possible with standard nodes.

### Q611: Explain the "Merge Node".
**Answer:**
It combines data from multiple branches back into a single flow. It can merge by appending, syncing based on a key, or waiting for all inputs.

### Q612: What is a "Cron Expression" used for in n8n?
**Answer:**
Defining the precise schedule for the "Schedule Trigger" (e.g., "0 9 * * 1" for Mondays at 9 AM).

### Q613: How do you handle errors in n8n (Try/Catch)?
**Answer:**
You can set an "Error Trigger" workflow or use the "Continue On Fail" setting on a node, connecting it to a specific error handling path (like a Code Node checking `error` output).

### Q614: What variable syntax is used to reference data from a previous node?
**Answer:**
`$node["NodeName"].json["fieldName"]` (or the shorter `$('NodeName').first().json.field` in newer versions).

### Q615: What is "Execution History"?
**Answer:**
A log of all past workflow runs, allowing you to debug failure by inspecting the data input/output at each specific step.

### Q616: What is the "Wait Node"?
**Answer:**
A node that pauses the workflow for a specific duration or until a specific date/time.

### Q617: Why use the "Split In Batches" node?
**Answer:**
To process large datasets in smaller chunks (loops) to avoid memory issues or API rate limits.

### Q618: What is "Credential Management" in n8n?
**Answer:**
Securely storing authentication details (API keys, OAuth tokens) separately from the workflow logic so they can be reused and kept safe.

### Q619: Can n8n run locally?
**Answer:**
Yes, it can be self-hosted via `npm` or Docker on your own infrastructure.

### Q620: What is the benefit of the "If" node (or "Switch" node)?
**Answer:**
It implements conditional logic, routing the workflow down different paths (True/False) based on data values.

## 2. Exam Study Guide Concepts (Source: exam_study_guide.md)

### Q621: Supervised vs. Unsupervised Learning: Main difference?
**Answer:**
Supervised learning uses **labeled** data (Input -> Output examples), while Unsupervised learning finds patterns in **unlabeled** data.

### Q622: Give an example of Reinforcement Learning.
**Answer:**
Game playing AI (AlphaGo), Robot walking, or Recommendation systems optimizing for long-term engagement.

### Q623: What replaces RNNs for modern language modeling?
**Answer:**
Transformers.

### Q624: Why is "Attention" critical in Transformers?
**Answer:**
It allows the model to look at *all* words in a sentence simultaneously (parallel processing) and understand context/relationships regardless of distance.

### Q625: Define "Tokenization".
**Answer:**
Breaking text into smaller units (tokens) for processing. 1 token is approximately 0.75 words.

### Q626: What is "Temperature" in LLM generation?
**Answer:**
A hyperparameter controlling randomness. Low (0.2) is deterministic/focused; High (0.8+) is creative/random.

### Q627: What is "Hallucination"?
**Answer:**
When an LLM confidently generates false or non-existent information.

### Q628: List the three main training stages of an LLM.
**Answer:**
Pre-training, Fine-tuning, and RLHF (Reinforcement Learning from Human Feedback).

### Q629: How does "Few-Shot" prompting differ from "Zero-Shot"?
**Answer:**
Few-Shot provides explicit examples (input-output pairs) in the prompt to guide the model, whereas Zero-Shot provides only instructions.

### Q630: What does the C.R.A.F.T. framework stand for?
**Answer:**
Context, Role, Action, Format, Target.

### Q631: Why use RAG over Fine-Tuning for factual updates?
**Answer:**
RAG connects to live/private data immediately without retraining. Fine-tuning is better for teaching *style* or *format*, not new facts.

### Q632: In RAG, what is "Embedding"?
**Answer:**
Converting text chunks into numerical vectors so mathematically similar meanings are close together in vector space.

### Q633: What is "Backpropagation"?
**Answer:**
The core algorithm for training neural networks, where error is calculated at the output and propagated backward to adjust weights.

### Q634: What is the "Context Window"?
**Answer:**
The maximum amount of text (tokens) a model can process in a single interaction (input + output).

### Q635: DALL-E 3 and Midjourney are examples of what type of GenAI?
**Answer:**
Text-to-Image models.

## 3. Technical Assessment & Answers (Source: test1_answers.md)

### Q636: For a "Loan Approval Predictor", why is Traditional AI preferred over GenAI?
**Answer:**
It is a discriminative task requiring precise, explainable boundaries based on structured data. Generative AI is uninterpretable and overkill/risky for binary classification.

### Q637: For "Personalized Marketing Content", why is GenAI preferred?
**Answer:**
The goal is to generate novel, creative text variations, which is exactly what LLMs excel at. Traditional classifiers cannot generate new content.

### Q638: What was the main issue with the prompt "Explain everything about data privacy"?
**Answer:**
It was too vague, lacked audience context, had no output format, and didn't specify depth.

### Q639: In the "Medical Data Extraction" few-shot example, why was JSON used?
**Answer:**
To ensure a structured, parseable output that separates specific fields like "dosage" and "frequency" for downstream systems.

### Q640: Why combine CoT, Self-Consistency, and Tree-of-Thought for bankruptcy analysis?
**Answer:**
Bankruptcy analysis is complex and high-stakes. CoT ensures reasoning is visible. ToT explores structured financial dimensions. Self-Consistency votes across multiple chains to reduce variance/error.

### Q641: Explain the "ReAct" cycle.
**Answer:**
Reason -> Act -> Observe. The model thinks, takes an action (tool call), observes the result, and loops until finished.

### Q642: What is "Semantic Fragmentation" in standard chunking?
**Answer:**
When fixed-size chunking cuts a complete concept (like a policy clause) in half, leaving two incomplete chunks that lose meaning individually.

### Q643: How does "Hybrid Search" usually work?
**Answer:**
It combines Keyword Search (BM25) for exact matches with Vector Search (Semantic) for meaning matching, merging the ranked results.

### Q644: What causes "Embedding Mismatch" in RAG?
**Answer:**
Using one model (e.g., Ada-002) to index documents and a *different* model (e.g., MiniLM) to embed the query. The vectors live in different spaces and cannot be compared.

### Q645: Why is "Overlap" important in chunking?
**Answer:**
It ensures that context at the edges of chunks is not lost, so a query matching the boundary can still retrieve a coherent piece of text.

### Q646: What constitutes a good "Role Definition" in a prompt?
**Answer:**
Assigning a specific persona (e.g., "You are a Senior Data Privacy Officer") to guide the tone, vocabulary, and perspective of the response.

### Q647: What distinguishes "Chain of Thought" from standard prompting?
**Answer:**
It explicitly asks the model to "think step-by-step" or output its reasoning process before the final answer.

### Q648: What is "Self-Correction" in an agentic workflow?
**Answer:**
The ability of an agent to review its own output (or tool error), identify a mistake, and try again (loop back) to fix it.

### Q649: Why is "Metadata Filtering" useful in Vector DBs?
**Answer:**
It allows you to restrict the semantic search to a specific subset of documents (e.g., "only search PDFs from 2024"), improving relevance and speed.

### Q650: In the "RoPE vs traditional positional embeddings" trace, what was the key finding?
**Answer:**
RoPE demonstrated superior extrapolation to long contexts (32K) compared to absolute positional encoding.

## 4. Learning Path Deep Dive (Source: learning_path.md)

### Q651: Define "Narrow AI" vs "General AI".
**Answer:**
Narrow AI is task-specific (current state). General AI (AGI) is human-level capability across all domains (hypothetical).

### Q652: What is the "Bias-Variance Tradeoff"?
**Answer:**
The balance between Underfitting (High Bias, model too simple) and Overfitting (High Variance, model too complex/memorizing noise).

### Q653: Explain "Gradient Descent".
**Answer:**
An optimization algorithm that iteratively adjusts network weights in the opposite direction of the gradient (error slope) to minimize the loss function.

### Q654: What is "Vanishing Gradient"?
**Answer:**
A problem in deep networks (especially RNNs) where gradients become so small during backpropagation that early layers stop learning.

### Q655: What is "Dropout" used for?
**Answer:**
Regularization. It randomly disables neurons during training to prevent over-reliance on specific nodes (overfitting).

### Q656: Difference between "Epoch" and "Batch Size"?
**Answer:**
Batch Size is samples per update step. Epoch is one full pass through the entire dataset.

### Q657: What is a "Confusion Matrix"?
**Answer:**
A table used to evaluate classification models, showing True Positives, False Positives, True Negatives, and False Negatives.

### Q658: Why use CNNs for images instead of Dense networks?
**Answer:**
CNNs use shared weights (filters) to capture spatial hierarchy and translation invariance, drastically reducing the parameter count compared to fully connected layers for image data.

### Q659: What is "Transfer Learning"?
**Answer:**
Taking a model pre-trained on a large dataset (like ImageNet) and fine-tuning it on a smaller, specific dataset.

### Q660: What does "ReLU" stand for?
**Answer:**
Rectified Linear Unit (Activation function: max(0, x)).

### Q661: What is "Word2Vec"?
**Answer:**
A technique to learn word embeddings where words with similar contexts have similar vector representations.

### Q662: Explain "Encoder-Decoder" architecture.
**Answer:**
A common architecture (e.g., Seq2Seq) where an Encoder processes input into a context vector, and a Decoder generates output from that context.

### Q663: "BERT" is Encoder-only or Decoder-only?
**Answer:**
Encoder-only. (Good for understanding/classification).

### Q664: "GPT" is Encoder-only or Decoder-only?
**Answer:**
Decoder-only. (Good for generation).

### Q665: What is "Positional Encoding" in Transformers?
**Answer:**
Since Transformers process parallelly (no order), this mathematical signal is added to embeddings to tell the model the *order* of words.

### Q666: What is "Zero-Shot CoT"?
**Answer:**
Prompting the model with just "Let's think step by step" without providing any few-shot examples.

### Q667: Define "Precision" and "Recall".
**Answer:**
Precision = TP / (TP + FP) (Quality of positive predictions). Recall = TP / (TP + FN) (Quantity of positives found).

### Q668: What is "F1 Score"?
**Answer:**
The harmonic mean of Precision and Recall.

### Q669: What is "K-Fold Cross-Validation"?
**Answer:**
Splitting data into K subsets; training K times using each subset as the test set once, to ensure robust evaluation.

### Q670: What is "Dimensionality Reduction" (e.g., PCA)?
**Answer:**
Reducing the number of features (variables) in a dataset while keeping the most critical information, to reduce noise and compute.

### Q671: What is "Self-Attention"?
**Answer:**
Mechanism where each position in a sequence attends to all other positions to compute a representation of the sequence.

### Q672: What is "Softmax"?
**Answer:**
An activation function that converts raw output scores (logits) into probabilities that sum to 1 (used in output layer).

### Q673: "Adam" is an example of what?
**Answer:**
An adaptive optimization algorithm (optimizer).

### Q674: What is "Data Augmentation"?
**Answer:**
Artificially increasing the size of a training set by modifying existing data (e.g., flipping images, synonym replacement).

### Q675: "Xavier/He Initialization" helps with?
**Answer:**
Setting initial weights properly to prevent vanishing/exploding gradients at the start of training.

### Q676: "ResNet" introduced what key innovation?
**Answer:**
Skip connections (Residual connections) allowing training of very deep networks.

### Q677: "T5" treats every NLP problem as?
**Answer:**
A Text-to-Text problem.

### Q678: "Masked Language Modeling" (MLM) is used by?
**Answer:**
BERT.

### Q679: "Next Sentence Prediction" (NSP) is used by?
**Answer:**
BERT.

### Q680: "Causal Language Modeling" (CLM) is used by?
**Answer:**
GPT.

### Q681: What is the "Sigmoid" function output range?
**Answer:**
(0, 1).

### Q682: What is the "Tanh" function output range?
**Answer:**
(-1, 1).

### Q683: "Random Forest" is an ensemble of?
**Answer:**
Decision Trees.

### Q684: "K-Means" is what type of algorithm?
**Answer:**
Unsupervised Clustering.

### Q685: What is a "Semantic Network"?
**Answer:**
A graph structure for representing knowledge where nodes are concepts and edges are relationships.

## 5. Advanced Drill-Down & Scenario Questions

### Q686: If your n8n workflow token expires every hour, what do you need?
**Answer:**
Auto-refresh credential logic (or just update the credentials in the dashboard if supported natively) or a logic in the workflow to refresh the token.

### Q687: In a "Plan-and-Execute" agent, what does the Planner do?
**Answer:**
Breaks the user request into a sequence of steps.

### Q688: In a "Plan-and-Execute" agent, what does the Executor do?
**Answer:**
Runs the step-by-step actions defined by the planner.

### Q689: Why is "Semantic Chunking" better for policy documents?
**Answer:**
Policies are structured (Section 1.2, 1.3). Semantic chunking respects these boundaries, whereas fixed token chunking might cut a rule in half.

### Q690: What does "Exploratory Data Analysis" (EDA) involve?
**Answer:**
Checking data shape, missing values, outliers, correlations, and distributions before modeling.

### Q691: "L1 Regularization" (Lasso) tends to do what to weights?
**Answer:**
Drive them to zero (sparse solution).

### Q692: "L2 Regularization" (Ridge) tends to do what to weights?
**Answer:**
Shrink them towards zero but not exactly to zero.

### Q693: "Early Stopping" relies on which dataset?
**Answer:**
Validation text (stops when validation loss stops improving).

### Q694: "Batch Normalization" allows you to use higher...?
**Answer:**
Learning rates.

### Q695: "Inception" networks are known for?
**Answer:**
Multi-scale feature extraction (width vs depth).

### Q696: "Seq2Seq" was primarily built for?
**Answer:**
Machine Translation.

### Q697: "GloVe" embeddings differ from "Word2Vec" how?
**Answer:**
GloVe is count-based (global matrix factorization), Word2Vec is predictive.

### Q698: "FastText" improves on Word2Vec by?
**Answer:**
Using subword information (n-grams), allowing it to handle out-of-vocabulary words.

### Q699: "LSTM" stands for?
**Answer:**
Long Short-Term Memory.

### Q700: "GRU" stands for?
**Answer:**
Gated Recurrent Unit.

### Q701: The "Forget Gate" is a component of?
**Answer:**
LSTM.

### Q702: "Blue Score" is a metric for?
**Answer:**
Machine Translation quality.

### Q703: "Rouge Score" is a metric for?
**Answer:**
Text Summarization quality.

### Q704: "Perplexity" is a metric for?
**Answer:**
Language Models (how surprised the model is by the text).

### Q705: What is "A/B Testing" in deployment?
**Answer:**
Comparing two versions of a model/workflow live to see which performs better.

### Q706: "Model Drift" refers to?
**Answer:**
The degradation of model performance over time as real-world data changes.

### Q707: "Hugging Face" is essentially?
**Answer:**
The "GitHub of AI" - a hub for models, datasets, and spaces.

### Q708: "Ollama" is popular for?
**Answer:**
Running LLMs locally on your machine.

### Q709: "LangSmith" is used for?
**Answer:**
Tracing and monitoring LangChain applications.

### Q710: "Pinecone" is a?
**Answer:**
Managed Vector Database.

### Q711: "ChromaDB" is a?
**Answer:**
Open-source Vector Database (often local).

### Q712: "Streamlit" allows you to?
**Answer:**
Build Python Data/AI web apps quickly.

### Q713: "Gradio" is similar to?
**Answer:**
Streamlit (UI for ML models).

### Q714: "FastAPI" is standard for?
**Answer:**
Building Python API backends for AI services.

### Q715: "Pydantic" is used for?
**Answer:**
Data validation and settings management using python type annotations.

### Q716: "Docker" ensures?
**Answer:**
Reproducible environments (containerization).

### Q717: "Kubernetes" orchestrates?
**Answer:**
Containers (scaling, management).

### Q718: "Reinforcement Learning from Human Feedback" (RLHF) was key to?
**Answer:**
Making ChatGPT align with human intent and safety.

### Q719: "Constitutional AI" (Anthropic) focuses on?
**Answer:**
Safety through principles/rules rather than just human labels.

### Q720: "LoRA" (Low-Rank Adaptation) is a technique for?
**Answer:**
Efficient Fine-Tuning (modifying fewer parameters).

### Q721: "Quantization" reduces model size by?
**Answer:**
Reducing the precision of weights (e.g., float32 to int8).

### Q722: "GGML/GGUF" are file formats for?
**Answer:**
Quantized models (crucial for local inference like Llama.cpp).

### Q723: "Temperature=0" is best for?
**Answer:**
Coding, math, factual extraction.

### Q724: "Temperature=1.0" is best for?
**Answer:**
Creative writing, brainstorming.

### Q725: "Top-P" (Nucleus Sampling) restricts generation to?
**Answer:**
The smallest set of tokens whose cumulative probability exceeds P.

### Q726: "Top-K" restricts generation to?
**Answer:**
The K most likely next tokens.

### Q727: "Stop Sequences" tell the model to?
**Answer:**
Halt generation immediately when a specific string is produced.

### Q728: "Frequency Penalty" discourages?
**Answer:**
Using the precise same words again (verbatim repetition).

### Q729: "Presence Penalty" discourages?
**Answer:**
Repetition of topics (encourages new topics).

### Q730: A "Token" is roughly how many characters?
**Answer:**
4 characters (in English).

### Q731: "1000 tokens" is roughly how many words?
**Answer:**
750 words.

### Q732: "Context Injection" is the core principle of?
**Answer:**
RAG.

### Q733: "Latent Space" refers to?
**Answer:**
The high-dimensional vector space where embeddings live.

### Q734: "Cosine Similarity" range?
**Answer:**
-1 to 1 (usually 0 to 1 for text embeddings).

### Q735: "Dot Product" requires vectors to be?
**Answer:**
Normalized (for it to equal Cosine Similarity).

### Q736: "Euclidean Distance" implies?
**Answer:**
Geometric distance (L2 norm). Lower is more similar.

### Q737: "HNSW" stands for?
**Answer:**
Hierarchical Navigable Small World (indexing algorithm).

### Q738: "IVF" stands for?
**Answer:**
Inverted File Index.

### Q739: "ANN" stands for?
**Answer:**
Approximate Nearest Neighbor.

### Q740: "Metadata" in vector DBs helps with?
**Answer:**
Filtering before (or after) vector search.

### Q741: "Hybrid Search" combines?
**Answer:**
Sparse vectors (Keywords) and Dense vectors (Semantics).

### Q742: "Sparse Vectors" are mostly?
**Answer:**
Zeros (like One-Hot or TF-IDF).

### Q743: "Dense Vectors" are mostly?
**Answer:**
Non-zero real numbers.

### Q744: "Reciprocal Rank Fusion" (RRF) is used to?
**Answer:**
Combine rankings from multiple search algorithms (Hybrid search).

### Q745: "Re-ranking" involves?
**Answer:**
Using a high-precision model (Cross-Encoder) to re-score the top K results from retrieval.

### Q746: "Cross-Encoder" inputs?
**Answer:**
Query + Document (concatenated) to output a similarity score. Slower but more accurate.

### Q747: "Bi-Encoder" inputs?
**Answer:**
Query and Document separately. Faster (pre-computable) but less accurate.

### Q748: "Splade" is a?
**Answer:**
Sparse embedding model (Learned sparse representations).

### Q749: "ColBERT" uses?
**Answer:**
Late interaction (token-level similarity) for high accuracy.

### Q750: The future of Agents relies on?
**Answer:**
Iterative Loops, Tool Use, and Memory (State).
