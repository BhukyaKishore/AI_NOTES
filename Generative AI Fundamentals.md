# Generative AI Fundamentals - Teaching Cheat Sheet

## Overview
This presentation covers 4 main topics:
1. What is Generative AI
2. Large Language Models (LLMs)
3. Traditional vs Generative AI
4. How AI Learns and Understands

---

## 1. What is Generative AI?

### Core Definition
Generative AI creates **new content** (text, images, code, media) rather than just analyzing existing data. It learns patterns from training data and generates novel combinations.

### Key Characteristics (4 main points)
1. **Pattern recognition** from training data
2. **Probabilistic generation** of new outputs (not deterministic)
3. **Multi-modal capabilities** (text, images, audio, video)
4. **Context-aware** responses

### Popular Examples
- **ChatGPT** - conversational AI and text generation
- **DALL-E** - text-to-image generation
- **GitHub Copilot** - code completion and generation
- **Midjourney** - artistic image generation
- **Stable Diffusion** - open-source image generation

### How It Works - Technical Foundation
- Learns **statistical patterns** from training data
- Uses **probability distributions** to predict and generate content
- Generates content **token by token** (or pixel by pixel for images)
- Each output is based on learned patterns, not direct copying

### Creative vs Analytical
- **Traditional AI**: "What category is this?" (classification)
- **Generative AI**: "What comes next?" or "Create something new" (generation)

---

## 2. Large Language Models (LLMs)

### What Are LLMs?
Sophisticated AI systems trained on **massive text datasets** to understand and generate human-like language using deep learning techniques.

### Three Core Technical Processes

#### 1. Tokenization
- Breaking text into smaller processable units
- Can be words, subwords, or characters
- Example: "unbelievable" → ["un", "believ", "able"]
- Allows handling of unknown words and efficient processing

#### 2. Embedding
- Converting tokens into **numerical vectors** (arrays of numbers)
- Captures semantic meaning in mathematical space
- Similar words have similar vector representations
- Enables mathematical operations on language

#### 3. Attention Mechanisms
- Core innovation of **Transformer architecture**
- Allows model to focus on relevant parts of input
- Understands relationships between words regardless of distance
- **Context-dependent representations**: "bank" in "river bank" vs "bank account" gets different vector values

### Training Data Sources
- **Common Crawl** - web pages from the internet
- **Wikipedia** - encyclopedic knowledge
- **Books** - literature and long-form content
- **Academic papers** - scientific and technical knowledge
- **Code repositories** - programming knowledge
- Typically **billions to trillions** of tokens

### Three-Stage Training Process

#### Stage 1: Pre-training
- Learning general language patterns
- Unsupervised learning on massive datasets
- Learns grammar, facts, reasoning patterns
- Most computationally expensive phase

#### Stage 2: Fine-tuning
- Adapting to specific tasks or domains
- Uses smaller, curated datasets
- Examples: instruction-following, coding, medical Q&A
- Relatively quick compared to pre-training

#### Stage 3: RLHF (Reinforcement Learning from Human Feedback)
- Human evaluators rank model outputs
- Model learns human preferences
- Improves safety, helpfulness, and accuracy
- Aligns model behavior with human values

### Key Metrics

**Parameter Count**
- Measures model size and capacity
- Ranges from millions to hundreds of billions
- More parameters generally mean more capability (but also more cost)
- Examples: GPT-3 (175B), Llama 3 (8B/70B), Phi-3 (3.8B/7B)

**Context Window**
- Number of tokens model can process at once
- Measured in tokens (typically 4K, 8K, 32K, 128K+)
- Determines how much text the model can "remember"
- Larger windows allow processing longer documents

**Performance Benchmarks**
- MMLU (Massive Multitask Language Understanding)
- HumanEval (code generation accuracy)
- TruthfulQA (factual accuracy)
- Various domain-specific tests

### Transformer Architecture
- **Self-attention layers** - understand word relationships
- **Feed-forward networks** - process information
- **Positional encoding** - track word order
- **Multiple layers** stacked (can be 12, 24, 96+ layers)

---

## 3. Traditional AI vs Generative AI

### Traditional AI

**Primary Focus**: Accuracy and precision

**Strengths**
- Excellent at classification tasks (spam detection, image recognition)
- Highly accurate for well-defined problems
- Predictable and consistent outputs
- Lower computational requirements
- Easier to validate and test

**Core Task Types**
- Classification (categorizing data)
- Prediction (forecasting outcomes)
- Analysis (finding patterns in existing data)

**Real-World Examples**
- **Gmail spam filter** - classifies emails as spam/not spam
- **Netflix recommendations** - predicts what you'll like
- **Medical diagnosis systems** - classifies symptoms/diseases
- **Fraud detection** - identifies suspicious transactions
- **Face recognition** - identifies individuals

**Limitations**
- Cannot create new content
- Limited to patterns already in training data
- Requires labeled datasets (supervised learning)
- Struggles with ambiguity and creative tasks
- Needs retraining for new categories

**Key Question**: "What category does this belong to?"

### Generative AI

**Primary Focus**: Creativity and content generation

**Strengths**
- Creates novel, original content
- Adapts to new contexts without retraining
- Reduces content creation time dramatically
- Enables creative applications across industries
- Can combine concepts in new ways

**Core Task Types**
- Content creation (text, images, code)
- Transformation (style transfer, translation)
- Completion (finishing sentences, code)
- Conversation (chatbots, virtual assistants)

**Real-World Examples**
- **Marketing copy generation** - creates ad text, product descriptions
- **Code generation** - writes functions, debugs code
- **Customer service chatbots** - handles inquiries naturally
- **Image synthesis** - creates artwork, designs
- **Music composition** - generates original melodies

**Opportunities**
- Automates creative workflows
- Democratizes content creation
- Enables personalization at scale
- Accelerates prototyping and ideation

**Challenges**
- Potential for bias in outputs
- Requires massive computational resources (GPUs, TPUs)
- May generate inaccurate information (hallucinations)
- Can produce inappropriate or harmful content
- Difficult to control output precisely
- High training and inference costs

**Key Questions**: "What could come next?" or "What would this look like?"

### Comparison Table

| Aspect | Traditional AI | Generative AI |
|--------|---------------|---------------|
| **Primary Focus** | Accuracy | Creativity |
| **Output Type** | Predictions/Classifications | Novel Content |
| **Data Requirements** | Labeled Datasets | Massive Unstructured Data |
| **Computational Needs** | Moderate | Extensive |
| **Training Approach** | Supervised Learning | Self-supervised + RLHF |
| **Flexibility** | Task-specific | General-purpose |
| **Interpretability** | Higher | Lower |

---

## 4. How AI Learns and Understands

### AI Learning Basics - Pattern Recognition

**Learning by Examples**
- Similar to human learning through repetition
- Sees thousands/millions of examples to learn patterns
- Example: Learning to recognize cats by seeing thousands of cat photos
- Gets better with more diverse examples

**Improvement Through Practice**
- Adjusts internal parameters based on errors
- Uses feedback to refine understanding
- Continuous learning during training phase

### Understanding Context

**Contextual Reading**
- Modern AI reads entire sentences/paragraphs at once
- Unlike older models that processed word-by-word
- Understands meaning from full context, not isolated words

**Multiple Meanings**
- Recognizes words can mean different things in different contexts
- **Example: "bank"**
  - "river bank" - shore/edge of water
  - "money bank" - financial institution
  - "bank on someone" - rely on/trust
- Context determines which meaning is relevant

**Semantic Understanding**
- Goes beyond literal word matching
- Understands synonyms, related concepts
- Can infer implied meaning

### Attention Mechanism - Focusing on What's Important

**What is Attention?**
- AI's ability to focus on relevant parts of input
- Similar to how humans pay attention to key words in conversation
- Not all words are equally important for understanding

**How Attention Works**
- Assigns different "weights" to different words
- Important words get more attention (higher weights)
- Less relevant words get less attention (lower weights)
- Example: In "The cat sat on the mat," understanding subject-verb-object relationships

**Self-Attention**
- Model attends to different parts of its own input
- Understands relationships between words in a sentence
- Can connect related concepts even if far apart in text

**Multi-Head Attention**
- Multiple attention mechanisms working in parallel
- Each "head" can focus on different types of relationships
- Captures syntax, semantics, and other linguistic features simultaneously

### From Understanding to Generation

**Token-by-Token Prediction**
- Generates one token at a time
- Each prediction considers all previous tokens
- Uses probability distribution over possible next tokens

**Temperature and Sampling**
- **Temperature**: Controls randomness (0 = deterministic, higher = more creative)
- **Top-k sampling**: Considers only k most likely tokens
- **Top-p sampling**: Considers tokens until cumulative probability reaches p

---

## 5. Open Source Models Overview

### Text Generation Models

#### Llama 3 (Meta)
- **Released**: 2024
- **Sizes**: 8B and 70B parameters
- **Context Window**: 8K tokens
- **Training**: 15 trillion tokens
- **Strengths**: Coding, reasoning, multilingual tasks
- **Use Cases**: Research, enterprise applications, chatbots
- **License**: Custom Meta license (relatively permissive)

#### Mistral AI
- **Size**: 7B parameters
- **Innovation**: Sliding window attention (4K window)
- **Performance**: Outperforms many larger models
- **License**: Apache 2.0 (very permissive)
- **Strengths**: Strong multilingual capabilities, efficient
- **Use Cases**: Real-time applications, mobile deployment, cost-effective solutions

#### Phi-3 (Microsoft)
- **Sizes**: 3.8B and 7B parameters
- **Training**: High-quality synthetic data
- **Optimization**: Mobile and edge devices
- **Performance**: Competitive with much larger models
- **Use Cases**: Edge computing, mobile apps, resource-constrained environments
- **Key Feature**: Small size with strong performance

### Code Generation Models

#### CodeGeeX
- **Size**: 13B parameters
- **Training**: 850B+ tokens of code
- **Languages**: Supports 20+ programming languages
- **Features**:
  - Code completion
  - Automatic documentation generation
  - Language translation between programming languages
- **Integration**: VS Code, JetBrains IDEs, Vim
- **Specialties**: Cross-language translation, multilingual code

#### CodeParrot
- **Architecture**: GPT-2 adapted for code
- **Training**: GitHub repositories
- **Languages**: Specializes in Python, JavaScript, Java
- **Features**:
  - Function completion
  - Bug detection
  - Code refactoring suggestions
- **Focus**: Practical coding assistance

### Image Generation Models

#### Stable Diffusion
- **Architecture**: Latent diffusion model
- **Parameters**: 890M
- **Output**: 512x512 to 1024x1024 images
- **Capabilities**:
  - Text-to-image generation
  - Inpainting (filling in missing parts)
  - Outpainting (extending images beyond borders)
  - Style transfer
- **Applications**:
  - Art generation
  - Product design
  - Architectural visualization
  - Creative prototyping
- **Advantage**: Open source, runs on consumer hardware

---

## Key Takeaways for Students

1. **Generative AI creates, Traditional AI classifies** - fundamentally different purposes
2. **LLMs understand context** through attention mechanisms and embeddings
3. **Training is multi-stage** - pre-training, fine-tuning, RLHF
4. **Open source models** are competitive and accessible for various applications
5. **Challenges remain** - bias, accuracy, computational costs, control

## Important Terms to Emphasize

- **Tokens**: Basic units of text processing
- **Embeddings**: Numerical representations of words/concepts
- **Attention**: Mechanism for focusing on relevant information
- **Parameters**: Learned weights in the model (more = larger capacity)
- **Context Window**: How much text the model can process at once
- **Hallucination**: When AI generates plausible but incorrect information
- **Fine-tuning**: Adapting a pre-trained model to specific tasks
- **RLHF**: Training with human feedback to align with preferences