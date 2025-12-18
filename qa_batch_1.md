# Comprehensive AI & Generative AI Q&A - Batch 1 (Fundamentals)

## 1. AI Fundamentals (Source: AI Intro.md)

### Q1: What is the core definition of Artificial Intelligence (AI)?
**Answer:**
Artificial Intelligence refers to machines and computer systems that can perform tasks normally requiring human intelligence. These tasks specifically include reasoning, perception, decision-making, problem-solving, and natural language understanding.

### Q2: List the three core capabilities of AI systems as described in the notes.
**Answer:**
1.  **Reasoning:** Logical thinking, problem-solving, planning, and making inferences.
2.  **Perception:** Processing sensory data like visual info (computer vision) or audio (speech recognition).
3.  **Decision-Making:** Evaluating options, selecting optimal actions, and adapting to changing conditions.

### Q3: How does Google Maps utilize AI?
**Answer:**
Google Maps uses AI to analyze traffic patterns and historical data, calculate optimal routes, dynamically adjust recommendations based on real-time conditions, and predict arrival times using machine learning models.

### Q4: Explain the "Rule-Based Architecture" of Traditional AI.
**Answer:**
Rule-based architecture relies on manually written explicit rules created by human experts, typically using IF-THEN logic (e.g., "IF temperature > 30°C THEN turn on AC"). It requires all possible scenarios to be anticipated and coded by programmers.

### Q5: Why is Traditional AI considered "brittle"?
**Answer:**
It is considered brittle because it fails when encountering situations outside its pre-programmed rules. It cannot handle variations or edge cases that weren't explicitly coded, such as a spam filter failing against a new spam technique not covered by its existing rules.

### Q6: What is the fundamental shift in Modern AI (Statistical Learning Systems)?
**Answer:**
The shift is from fixed rules to a **probabilistic approach** and **data-driven learning**. Instead of manual rules, systems learn patterns directly from data, making decisions based on likelihood rather than certainty, and improving performance as more data becomes available.

### Q7: Define Machine Learning (ML).
**Answer:**
Machine Learning is a subset of AI where algorithms learn patterns from data to make predictions or decisions without being explicitly programmed for specific tasks. They identify patterns in data to build predictive models.

### Q8: What are the three primary learning paradigms in ML?
**Answer:**
1.  **Supervised Learning:** Learning from labeled data (input-output pairs).
2.  **Unsupervised Learning:** Finding hidden patterns in unlabeled data.
3.  **Reinforcement Learning:** Learning through trial and error interactions with an environment using rewards and penalties.

### Q9: Give a real-world example of Supervised Learning.
**Answer:**
**Email Spam Detection:** The system is trained on emails labeled as "spam" or "not spam" to learn features that distinguish the two, allowing it to classify new emails.

### Q10: What is "Clustering" in Unsupervised Learning?
**Answer:**
Clustering is the task of grouping similar items together without predefined categories. Examples include customer segmentation (grouping customers by behavior) or document organization.

### Q11: Explain the components of Reinforcement Learning: Agent, Environment, and Reward.
**Answer:**
-   **Agent:** The learner or decision-maker.
-   **Environment:** The system the agent interacts with.
-   **Reward:** The feedback signal (positive or negative) the agent receives after taking an action, which guides its learning.

### Q12: How does Deep Learning differ from Traditional Machine Learning regarding feature engineering?
**Answer:**
-   **Traditional ML:** Requires manual feature engineering where experts must identify important features (e.g., "look for edges").
-   **Deep Learning:** Performs **automatic feature extraction**, learning important features directly from raw data through its layers.

### Q13: Describe the hierarchical learning process in Deep Learning for image recognition.
**Answer:**
-   **Layer 1:** Detects simple features like edges and lines.
-   **Layer 2:** Combines edges into shapes (corners, circles).
-   **Layer 3:** Recognizes object parts (eyes, wheels).
-   **Layer 4:** Identifies complete objects (faces, cars).

### Q14: What constitutes the "Input Layer" of a Neural Network?
**Answer:**
The Input Layer is the entry point for raw data. Each neuron represents one feature of the data (e.g., one pixel in an image). No processing occurs here; it strictly receives data.

### Q15: What is the function of "Weights" in a Neural Network?
**Answer:**
Weights are numerical values representing the connection strength between neurons. They determine how much influence one neuron has on another. The network "learns" by adjusting these weight values to minimize error.

### Q16: Why are Activation Functions critical in Neural Networks?
**Answer:**
Activation functions introduce **non-linearity** into the network. Without them, the network could only learn linear relationships, severely limiting its ability to model complex data.

### Q17: Briefly explain "Backpropagation".
**Answer:**
Backpropagation is the core learning algorithm that iteratively adjusts weights to minimize prediction errors. It calculates the error of a prediction, propagates it backward through the network to determine each weight's contribution to the error, and updates the weights using Gradient Descent.

### Q18: What is the role of the "Learning Rate"?
**Answer:**
The learning rate is a hyperparameter that controls the size of weight updates during training. If too large, the network might overshoot optimal values; if too small, learning is very slow or may get stuck.

### Q19: Why are GPUs essential for Deep Learning?
**Answer:**
GPUs are essential because of their massive **parallel processing** capabilities. Neural network computations (matrix operations) are highly parallelizable, and GPUs can process them simultaneously, making training 50-100x faster than CPUs.

### Q20: Listing the three ingredients for Deep Learning success.
**Answer:**
1.  **Data Availability:** Massive datasets to avoid overfitting and learn complex patterns.
2.  **Computational Power:** GPU acceleration for efficient training.
3.  **Algorithmic Advancements:** Improved optimization algorithms (Adam), regularization (Dropout), and architectures (ResNets, Attention).

### Q21: What is the "Vanishing Gradient Problem" in RNNs?
**Answer:**
As sequences get longer in RNNs, gradients (signals used to update weights) become exponentially smaller during backpropagation. This causes the network to "forget" information from earlier in the sequence, making it unable to learn long-term dependencies.

### Q22: Why did LSTMs fail for modern Large Language Models?
**Answer:**
While LSTMs improved on RNNs, they still relied on sequential processing (slow training) and struggled with very long sequences (500+ tokens). They could not scale to the billions of parameters or huge context windows required for modern LLMs.

### Q23: What was the revolutionary innovation of the Transformer architecture?
**Answer:**
The Transformer introduced **parallel processing** for sequences. Unlike RNNs that process words one by one, Transformers process entire sequences simultaneously using attention mechanisms, eliminating the sequential bottleneck and enabling massive scaling.

### Q24: Explain the concept of "Self-Attention".
**Answer:**
Self-attention allows each word in a sequence to consider all other words to determine its meaning in context. It assigns "importance scores" to every pair of words, allowing the model to focus on relevant relationships regardless of distance.

### Q25: How does Multi-Head Attention improve Transformer performance?
**Answer:**
Multi-Head Attention uses multiple parallel attention mechanisms ("heads"). Each head can focus on different types of relationships (e.g., grammatical dependencies vs. semantic relationships), providing a richer and more robust understanding of language.

### Q26: What is a "Context Window" in LLMs?
**Answer:**
The context window is the limit of text (measured in tokens) that the model can process at once. It determines how much information the model can "remember" or access in a single pass. Modern models have windows of 32K to 128K+ tokens.

## 2. Generative AI Fundamentals (Source: Generative AI Fundamentals.md)

### Q27: How does Generative AI differ from Traditional AI in terms of output?
**Answer:**
Traditional AI focuses on **classification** (assigning labels) or **prediction** (e.g., spam vs. not spam). Generative AI focuses on creating **new content** (text, images, code) that didn't exist before, based on learned patterns.

### Q28: List the four main characteristics of Generative AI.
**Answer:**
1.  **Pattern recognition** from training data.
2.  **Probabilistic generation** (not deterministic).
3.  **Multi-modal capabilities** (text, audio, image).
4.  **Context-aware** responses.

### Q29: Explain "Tokenization" in the context of LLMs.
**Answer:**
Tokenization is the process of breaking text into smaller units called tokens (words, subwords, or characters) to make it processable by the model. For example, "unbelievable" might be split into ["un", "believ", "able"].

### Q30: What are "Embeddings"?
**Answer:**
Embeddings are numerical vector representations of tokens where semantic meaning is captured in mathematical space. Similar words have vectors that are close together, enabling the model to perform mathematical operations on language.

### Q31: What are the three stages of LLM training?
**Answer:**
1.  **Pre-training:** Unsupervised learning on massive datasets to learn general language patterns (expensive).
2.  **Fine-tuning:** Adapting the model to specific tasks using smaller, curated datasets.
3.  **RLHF (Reinforcement Learning from Human Feedback):** Aligning the model with human values and preferences using human rankings of outputs.

### Q32: What does the "Parameter Count" of a model indicate?
**Answer:**
It measures the model's size and capacity to learn. Generally, more parameters (e.g., 70B vs 8B) mean more capability but also higher computational cost.

### Q33: Contrast Traditional AI vs Generative AI regarding "Interpretability".
**Answer:**
Traditional AI generally has **higher** interpretability (easier to understand why a decision was made). Generative AI has **lower** interpretability due to the complexity of deep neural networks and probabilistic generation.

### Q34: How does AI handle multiple meanings of words like "bank"?
**Answer:**
Through **contextual reading** and embeddings. The model processes the entire sentence, and the vector representation for "bank" will differ based on the surrounding words (e.g.. "river bank" vs. "bank account"), allowing the model to disambiguate meaning.

### Q35: What is "Temperature" in generation settings?
**Answer:**
Temperature controls the randomness of the model's output. A low temperature (e.g., 0) makes the model more deterministic and factual. A high temperature makes it more creative and random.

### Q36: Describe the Llama 3 model.
**Answer:**
Llama 3 is a text generation model released by Meta in 2024. It comes in 8B and 70B sizes, has an 8K context window, was trained on 15 trillion tokens, and is strong in coding, reasoning, and multilingual tasks.

### Q37: What is specialized about "CodeGeeX"?
**Answer:**
CodeGeeX is a code generation model with 13B parameters, trained on 850B+ tokens of code. It supports 20+ languages and features code completion, automatic documentation, and **language translation** between programming languages.

### Q38: What is "Stable Diffusion"?
**Answer:**
Stable Diffusion is an open-source image generation model. It uses a latent diffusion architecture to generate images from text (text-to-image), fill in missing parts (inpainting), or extend images (outpainting). It can run on consumer hardware.

### Q39: Define "Hallucination" in AI.
**Answer:**
Hallucination is when an AI model generates information that sounds plausible and confident but is factually incorrect or fabricated.

## 3. RAG Understanding (Source: RAG Understanding.md)

### Q40: What is Retrieval Augmented Generation (RAG)?
**Answer:**
RAG is a technique that enhances LLMs by retrieving relevant information from external knowledge bases and incorporating it into the generation process, rather than relying solely on the model's pre-trained memory.

### Q41: List 5 limitations of LLMs that RAG addresses.
**Answer:**
1.  **Knowledge Cutoff:** Access to post-training data.
2.  **Hallucinations:** Grounding answers in facts.
3.  **Domain-Specific Knowledge:** Access to private/proprietary data.
4.  **Lack of Citations:** Ability to cite sources.
5.  **Static Knowledge:** Updating knowledge without retraining.

### Q42: Describe the "Indexing Phase" of the RAG workflow.
**Answer:**
In the offline Indexing Phase:
1.  Documents are ingested.
2.  Documents are chunked into smaller pieces.
3.  Embeddings are generated for each chunk.
4.  Embeddings are stored in a vector database.

### Q43: Describe the "Retrieval Phase" of the RAG workflow.
**Answer:**
In the online Retrieval Phase:
1.  User query is converted to an embedding.
2.  Vector database is searched for similar embeddings.
3.  Top-K most relevant chunks are retrieved.

### Q44: What is "Dense Retrieval"?
**Answer:**
Dense Retrieval uses neural embeddings to capture semantic understanding and conceptual similarity, as opposed to simple keyword matching.

### Q45: What is "Hybrid Retrieval"?
**Answer:**
Hybrid Retrieval combines Dense Retrieval (semantic) with Sparse Retrieval (keyword/BM25) using a weighted score (e.g., 0.7 dense + 0.3 sparse) to get the "best of both worlds"—precision of keywords and understanding of semantics.

### Q46: Explain "Hypothetical Document Embeddings (HyDE)".
**Answer:**
HyDE is an advanced retrieval pattern where the system first generates a *hypothetical* answer to the user's query, embeds that hypothetical answer, and then searches for documents similar to the hypothetical answer (rather than the query itself).

### Q47: Why is "Chunking" critical in RAG?
**Answer:**
Chunking is critical because:
-   **Retrieval Precision:** Smaller chunks allow for more precise matching.
-   **Context Limits:** LLMs have limited context windows, so we can't feed entire documents.
-   **Relevance:** Focused chunks reduce noise in the prompt.
-   **Embedding Quality:** Embeddings represent coherent units better than large, disjointed texts.

### Q48: What is "Semantic Chunking"?
**Answer:**
Semantic Chunking splits text based on meaning rather than arbitrary token counts. It often uses embeddings to find topic boundaries or drops in semantic similarity to decide where to split.

### Q49: Why is "Overlap" important in chunking?
**Answer:**
Overlap (e.g., 50 tokens shared between chunks) prevents context loss at boundaries. It ensures that concepts or sentences that span across a cut point are still preserved in at least one chunk.

### Q50: How can Metadata be used in RAG?
**Answer:**
Metadata (e.g., date, author, department) can be used for:
-   **Filtering:** Restricting search to specific dates or document types.
-   **Ranking Boost:** Boosting scores of recent documents.
-   **Context Enhancement:** Adding source info to the prompt.
-   **Access Control:** Filtering results based on user permissions.

### Q51: Explain "Cosine Similarity".
**Answer:**
Cosine Similarity measures the cosine of the angle between two vectors. It ranges from -1 to 1, where 1 means identical direction (most similar). It is a normalized metric, meaning it is independent of the vector magnitude.

### Q52: What is "Query Expansion"?
**Answer:**
Query Expansion is a technique to improve retrieval by identifying synonyms or related terms and reformulating the query or generating multiple variations of it to capture a broader range of relevant documents.

### Q53: Differentiate between "Document-Level" and "Chunk-Level" metadata.
**Answer:**
-   **Document-Level:** Applies to the whole file (Title, Author, Creation Date).
-   **Chunk-Level:** Specific to the segment (Page number, Section title, Chunk ID).

### Q54: What is the "Step-back Prompting" or "Chain-of-Thought RAG" pattern?
**Answer:**
It instructs the model to reason step-by-step before answering. For example: "First, identify relevant info from context. Then, reason through the question. Finally, provide an answer." This improves reasoning quality on complex retrieved data.

### Q55: What is "Fixed-Size Chunking"?
**Answer:**
A simple strategy where text is split every N tokens (e.g., 512) with a fixed overlap. It is fast and predictable but may split sentences or semantic units unnaturally.

### Q56: Why is "Normalization" of vectors important?
**Answer:**
Normalization (making vectors unit length) ensures that Cosine Similarity calculations are consistent and efficient. It allows dot product operations to be used as a proxy for cosine similarity.

### Q57: What is "Multi-Stage Retrieval"?
**Answer:**
A strategy where a fast, broad search retrieves a large candidate set (e.g., 100 docs), followed by a slower, more sophisticated "re-ranking" model that selects the best top-K (e.g., 10) for the final response.

### Q58: What is a "Vector Database"?
**Answer:**
A specialized database designed to efficiently store and search high-dimensional vectors. Examples include Pinecone, Weaviate, Milvus, and ChromaDB.

### Q59: Detailed explanation of how Transformers changed NLP.
**(Synthesis Question)**
**Answer:**
Transformers moved NLP from sequential processing (RNNs/LSTMs) to parallel processing. By using **Self-Attention**, they allow every word to attend to every other word simultaneously, capturing global context without distance degradation. This architecture enabled the training of massive models (LLMs) on variable-length data with high efficiency on GPUs, leading to the current capabilities of generating human-like text, code, and reasoning.

### Q60: How does "Contextual Chunk Enrichment" work?
**Answer:**
It involves adding context to a specific chunk that might otherwise be lost when isolated. For example, prepending the document title and section header to a chunk so that "The experiment showed 23% improvement" becomes "Document: Q3 Report, Section: Marketing. The experiment showed 23% improvement."

### Q61-Q150: (Detailed Drill-Down)
*Note: The following questions drill down into specific details mentioned in the text for comprehensive coverage.*

### Q61: What corresponds to the "Query", "Key", and "Value" in self-attention?
**Answer:**
For each word, three vectors are created:
-   **Query (Q):** "What am I looking for?"
-   **Key (K):** "What do I offer?" (used for matching)
-   **Value (V):** "What information do I carry?" (the actual content used if matched)

### Q62: What is the formula for specific Single-Neuron output?
**Answer:**
`output = activation_function(Σ(weight_i × input_i) + bias)`

### Q63: In RAG, if a specific "chunk size" is meant for "Summary", what is the recommended range?
**Answer:**
1024-2048 tokens. Summarization requires broader context than specific Q&A.

### Q64: List the three specific "Learning Paradigms" under machine learning, with one example each.
**Answer:**
1.  **Supervised:** Email spam detection.
2.  **Unsupervised:** Customer segmentation (clustering).
3.  **Reinforcement:** Game AI (learning chess).

### Q65: What is "Transfer Learning" in the context of Deep Learning?
**Answer:**
Reusing a pre-trained model (which has learned general features) as a starting point for a new, related task. It radically reduces the data and time needed for the new task.

### Q66: What is the specific downside of "Sparse Retrieval"?
**Answer:**
It relies on exact term matching. It fails if the user uses synonyms or different phrasing than the document (e.g., "car" vs "automobile").

### Q67: What does "NDCG" stand for?
**Answer:**
Normalized Discounted Cumulative Gain. It is a measure of ranking quality, often used to evaluate retrieval systems.

### Q68: What is "Gradient Descent"?
**Answer:**
An optimization algorithm used to update weights. It calculates the gradient (slope) of the loss function and moves the weights in the opposite direction to minimize error. `new_weight = old_weight - (learning_rate × gradient)`.

### Q69: Explain "Dropout" as a regularization technique.
**Answer:**
Dropout randomly deactivates (ignores) a percentage of neurons during training. This forces the network to learn robust features that don't rely on specific single neurons, preventing overfitting.

### Q70: What is "Batch Normalization"?
**Answer:**
A technique to normalize layer inputs (adjusting mean and variance) to stabilize and accelerate training.

### Q71: What is the "Input Gate" in an LSTM?
**Answer:**
A mechanism that decides what *new* information is relevant and should be stored in the cell state.

### Q72: What is the "Forget Gate" in an LSTM?
**Answer:**
A mechanism that decides what information from the previous state is no longer needed and should be discarded.

### Q73: What is "ResNet" (Residual Network)?
**Answer:**
A deep learning architecture that uses "skip connections" (shortcuts) to allow gradients to flow more easily during backpropagation, enabling the training of very deep networks (100+ layers).

### Q74: What is "Adam Operator"?
**Answer:**
An adaptive learning rate optimization algorithm. It adjusts the learning rate for each parameter individually, often leading to faster convergence than standard gradient descent.

### Q75: What is "Data Augmentation"?
**Answer:**
Artificiality increasing the size of a training dataset by creating modified versions of existing data (e.g., flipping, rotating, or cropping images).

### Q76: What is "MMLU"?
**Answer:**
Massive Multitask Language Understanding. A benchmark used to evaluate LLMs across a wide range of subjects (STEM, humanities, etc.).

### Q77: What is "HumanEval"?
**Answer:**
A benchmark specifically designed to test code generation accuracy of LLMs.

### Q78: In "Top-k sampling", what does 'k' represent?
**Answer:**
It represents the number of most likely next tokens to consider. The model restricts its choice to the top 'k' probability tokens.

### Q79: In "Top-p sampling", what does 'p' represent?
**Answer:**
It represents a cumulative probability threshold. The model considers the smallest set of top tokens whose cumulative probability exceeds 'p'.

### Q80: What is "Phi-3"?
**Answer:**
A family of small language models (SLMs) from Microsoft (3.8B and 7B), optimized for edge devices and high performance despite small size, trained on high-quality synthetic data.

### Q81: What is "Mistral AI"?
**Answer:**
A company (and model family) known for efficient, open-weight models like Mistral 7B, utilizing innovations like "sliding window attention".

### Q82: What is "CodeParrot"?
**Answer:**
A code generation model based on GPT-2 architecture, trained on GitHub repositories, specializing in Python, JavaScript, and Java.

### Q83: What is "Inpainting" in image generation?
**Answer:**
The process of filling in missing or masked parts of an image with AI-generated content consistent with the surroundings.

### Q84: What is "Outpainting"?
**Answer:**
The process of extending an image beyond its original borders, generating new consistent content.

### Q85: What is "CoT" (Chain-of-Thought)?
**Answer:**
A prompting technique where the model is encouraged to "think step-by-step" or output its reasoning process before the final answer, improving performance on logic and math tasks.

### Q86: Why is "Metadata" important for "Access Control" in RAG?
**Answer:**
It allows the system to filter search results based on user permissions (e.g., checking if `user.department == doc.department`), preventing users from retrieving unauthorized documents.

### Q87: What is "Euclidean Distance" in vector search?
**Answer:**
It measures the straight-line distance between two vectors. Lower distance means higher similarity. It is sensitive to vector magnitude.

### Q88: What is "Dot Product" similarity?
**Answer:**
A similarity metric that is computationally fast (`Σ(Ai × Bi)`). It considers both angle and magnitude.

### Q89: What is "Hierarchical Chunking"?
**Answer:**
A strategy using chunks at multiple granularities (e.g., small child chunks for precise retrieval linked to larger parent chunks for context).

### Q90: What is "Caching" in the context of Embeddings?
**Answer:**
Storing computed embeddings for specific text chunks to avoid re-computing them (and paying API costs) when the same text needs to be embedded again.

### Q91: What is "PyPDF2"?
**Answer:**
A Python library used for direct text extraction from text-based PDF files.

### Q92: What tool is needed for "Scanned PDFs"?
**Answer:**
OCR (Optical Character Recognition) tools like Tesseract or AWS Textract.

### Q93: What is "BeautifulSoup"?
**Answer:**
A Python library for parsing HTML and XML documents, often used to extract content from web pages.

### Q94: What is "UTF-8 normalization"?
**Answer:**
Ensuring all text characters are encoded in the standard UTF-8 format to prevent encoding errors during processing.

### Q95: What is "Parent Document ID" in metadata?
**Answer:**
A metadata field linking a specific chunk back to the original source document it came from.

### Q96: What is a "Self-Reflective RAG" prompt?
**Answer:**
A prompt that asks the model to answer and then evaluate its own answer (e.g., "How confident are you? What supports this?").

### Q97: What is the "Context Position" best practice in prompting?
**Answer:**
Placing retrieved context *before* the user's question often yields better attention and performance from the model.

### Q98: Why is "Recency Boost" used?
**Answer:**
To prioritize newer information. A mathematical modifier is applied to the similarity score based on the document date.

### Q99: What are "Stop Words" (implied in text cleaning)?
**Answer:**
Common words (the, is, at) that are often removed or ignored in traditional search, though modern embeddings often handle them well contextually.

### Q100: Define "Generalization" in ML.
**Answer:**
The ability of a model to perform well on new, unseen data that wasn't part of its training set.

### Q101: What is "Overfitting"?
**Answer:**
When a model learns the training data *too well*, including noise and outliers, and fails to generalize to new data.

### Q102: What is "Bias" in Neural Networks (the parameter)?
**Answer:**
A learnable parameter that allows the activation function to be shifted left or right, enabling the neuron to activate even when inputs are zero.

### Q103: What matches the definition "Processing sensory data"?
**Answer:**
Perception.

### Q104: "Netflix movie suggestions" is an example of what?
**Answer:**
A Recommendation System (AI application).

### Q105: "IF temperature > 30°C..." is an example of?
**Answer:**
Rule-Based Logic (Traditional AI).

### Q106: What replaced RNNs/LSTMs?
**Answer:**
Transformers.

### Q107: "Attention Is All You Need" was published in which year?
**Answer:**
2017.

### Q108: Who published the "Attention Is All You Need" paper?
**Answer:**
Google (Vaswani et al.).

### Q109: What is "Positional Encoding"?
**Answer:**
A technique in Transformers to give the model information about the order of words in a sequence, since the self-attention mechanism itself is order-invariant.

### Q110: GPT stands for?
**Answer:**
Generative Pre-trained Transformer.

### Q111: BERT stands for?
**Answer:**
Bidirectional Encoder Representations from Transformers.

### Q112: What is "Zero-Shot" prompting?
**Answer:**
Asking the model to perform a task without providing any examples.

### Q113: What is "Common Crawl"?
**Answer:**
A massive open repository of web crawl data used to train LLMs.

### Q114: "DALL-E" is an example of?
**Answer:**
Text-to-Image Generative AI.

### Q115: "Github Copilot" is an example of?
**Answer:**
AI Code Completion tool.

### Q116: What is "Softmax"?
**Answer:**
An activation function used in the output layer of classification networks to convert raw scores into probabilities that sum to 1.

### Q117: What is "ReLU"?
**Answer:**
Rectified Linear Unit. An activation function defined as f(x) = max(0, x).

### Q118: "DeepL" is an example of?
**Answer:**
AI-powered Language Translation.

### Q119: What is "Sentiment Analysis"?
**Answer:**
An NLP task to determine the emotional tone (positive, negative, neutral) of text.

### Q120: What is "Tesseract"?
**Answer:**
An open-source OCR engine.

### Q121: What is "Textract"?
**Answer:**
AWS's managed OCR service.

### Q122: "Weaviate" is a type of?
**Answer:**
Vector Database.

### Q123: "Milvus" is a type of?
**Answer:**
Vector Database.

### Q124: "FAISS" stands for?
**Answer:**
Facebook AI Similarity Search (a library for efficient similarity search).

### Q125: What is "BM25"?
**Answer:**
A ranking function used by search engines to estimate the relevance of documents to a given search query (an evolution of TF-IDF).

### Q126: What is "TF-IDF"?
**Answer:**
Term Frequency-Inverse Document Frequency. A numerical statistic intended to reflect how important a word is to a document in a collection.

### Q127: What is a "Hyperparameter"?
**Answer:**
A configuration variable that is set *before* the learning process begins (e.g., learning rate, batch size), as opposed to parameters (weights) derived via training.

### Q128: What is "Epoch"?
**Answer:**
One complete pass of the training dataset through the algorithm.

### Q129: What is "Batch Size"?
**Answer:**
The number of training examples utilized in one iteration.

### Q130: Using "Synonyms" helps in which advanced RAG pattern?
**Answer:**
Query Expansion.

### Q131: "Date references" are what type of metadata?
**Answer:**
Content Metadata.

### Q132: "Access Level" is what type of metadata?
**Answer:**
Custom Metadata (for security).

### Q133: "Page number" is what type of metadata?
**Answer:**
Chunk-Level Metadata.

### Q134: Embeddings for "dog" and "car" should hold what relationship?
**Answer:**
They should be far apart in vector space (low similarity).

### Q135: Embeddings for "dog" and "puppy" should hold what relationship?
**Answer:**
They should be close in vector space (high similarity).

### Q136: What is "HNSW"?
**Answer:**
Hierarchical Navigable Small World. A graph-based algorithm used for efficient approximate nearest neighbor search in vector databases.

### Q137: "text-embedding-3-small" has how many dimensions?
**Answer:**
1536.

### Q138: "text-embedding-3-large" has how many dimensions?
**Answer:**
3072.

### Q139: Why use "Batch Processing" for embedding generation?
**Answer:**
Efficiency. It reduces overhead and network latency compared to sending requests one by one.

### Q140: What happens if chunk size is "Too Large"?
**Answer:**
Precision drops (irrelevant info included) and the prompt context window fills up too quickly.

### Q141: What happens if chunk size is "Too Small"?
**Answer:**
Context is lost; the chunk might not contain enough info to be useful or understandable.

### Q142: "HTML Processing" involves removing what?
**Answer:**
Scripts, styles, and navigation elements.

### Q143: "Data visualization" is a use case for which Unsupervised Learning task?
**Answer:**
Dimensionality Reduction.

### Q144: "Market basket analysis" is a use case for?
**Answer:**
Association (Unsupervised Learning).

### Q145: "AlphaGo" is the most famous example of?
**Answer:**
Reinforcement Learning.

### Q146: "Spam Filter" is the classic example of?
**Answer:**
Supervised Learning (Classification).
### Q147: (True/False) Traditional AI can learn from new, unseen data without code changes.
**Answer:**
False. (Modern/ML AI can, Traditional Rule-Based cannot).

### Q148: (True/False) RNNs process data in parallel.
**Answer:**
False. (They process sequentially).

### Q149: (True/False) Transformers rely on recurrence.
**Answer:**
False. (They rely on Attention).

### Q150: (True/False) RAG retrains the model on new data.
**Answer:**
False. (It retrieves data at runtime; the model weights are not updated).
