# Prompt Engineering Best Practices Guide

## Prompt Structure and Formatting Best Practices

### Understanding
- **Clear and specific instructions**: Be explicit about what you want the AI to do
- **Proper formatting**: Use line breaks, headings, and structure to organize complex prompts
- **Complete context**: Provide all necessary information upfront
- **Unambiguous language**: Avoid vague terms that could be interpreted multiple ways
- **Structured sections**: Separate different parts of your prompt (context, task, constraints, format)

### Example
```
Task: Analyze the following customer review

Review: "The product arrived late but the quality exceeded my expectations. Customer service was helpful when I called about the delay."

Please provide:
1. Overall sentiment (positive/negative/neutral)
2. Key themes mentioned
3. Actionable insights for the business
```

---

## Zero-shot, Few-shot, and Chain-of-Thought Prompting

### Zero-shot Prompting
- **No examples provided**: The model relies solely on its training to complete the task
- **Best for**: Simple, well-defined tasks or when the model has strong base capabilities
- **Faster**: Requires less prompt space and processing
- **May be less accurate**: Without examples, the model might misunderstand your specific needs

**Example:**
```
Translate the following sentence to French:
"The weather is beautiful today."
```

### Few-shot Prompting
- **Includes examples**: You provide 2-10 examples of the task before asking the model to perform it
- **Demonstrates format**: Shows the exact input-output pattern you want
- **Improves accuracy**: Helps the model understand nuanced requirements
- **Uses more tokens**: Takes up more of your context window

**Example:**
```
Extract the person's name and email from these messages:

Input: "Hi, I'm John Smith. Reach me at john.smith@email.com"
Output: {"name": "John Smith", "email": "john.smith@email.com"}

Input: "This is Sarah Johnson, my contact is sarah.j@company.org"
Output: {"name": "Sarah Johnson", "email": "sarah.j@company.org"}

Now extract from this message:
Input: "I'm Michael Chen and you can email me at m.chen@startup.io"
```

### Chain-of-Thought Prompting
- **Encourages reasoning**: Asks the model to show its work step-by-step
- **Improves complex tasks**: Particularly effective for math, logic, and multi-step problems
- **Increases transparency**: You can see how the model arrived at its answer
- **Use "Let's think step by step"**: This phrase often triggers better reasoning
- **Better for accuracy**: Reduces errors in complex reasoning tasks
- **Can include self-verification**: Model can check its own work

**Example 1: Math Problem**
```
Question: A restaurant has 48 customers. 25% leave after appetizers, then 12 new customers arrive, and finally 1/3 of the current total leave. How many customers remain?

Please solve this step by step, showing your reasoning:

Step 1: Calculate how many customers leave after appetizers
- 25% of 48 = 0.25 × 48 = 12 customers leave
- Remaining: 48 - 12 = 36 customers

Step 2: Add new arrivals
- 36 + 12 = 48 customers now

Step 3: Calculate 1/3 who leave
- 1/3 of 48 = 48 ÷ 3 = 16 customers leave
- Final count: 48 - 16 = 32 customers

Step 4: Verify the answer
- Started with 48, lost 12, gained 12 (back to 48), lost 16 = 32 ✓

Answer: 32 customers remain
```

**Example 2: Logical Reasoning**
```
Question: All roses are flowers. Some flowers fade quickly. Therefore, do all roses fade quickly?

Let's analyze this step by step:

Step 1: Identify what we know for certain
- Premise 1: All roses are flowers (roses ⊂ flowers)
- Premise 2: Some flowers fade quickly (not all flowers)

Step 2: Examine the logical relationship
- Just because roses are a subset of flowers doesn't mean they share ALL properties with ALL flowers
- "Some flowers fade quickly" means at least one flower fades quickly, but not necessarily all

Step 3: Consider what we can and cannot conclude
- We CAN conclude: Roses are flowers
- We CANNOT conclude: All roses fade quickly
- Why? Because "some" doesn't mean "all"

Step 4: Real-world check
- Some flowers (like morning glories) fade in hours
- Other flowers (like carnations) last weeks
- Roses could be in either group based on the given information

Answer: No, we cannot conclude that all roses fade quickly. The premises only tell us that some flowers fade quickly, not that all flowers (including all roses) do.
```

**Example 3: Business Analysis**
```
Question: Should a company launch a premium product line if their current market share is 15% and competitors have 40% and 25% market share?

Let's think through this systematically:

Step 1: Analyze current market position
- Company has 15% market share (third place)
- Gap to leader: 40% - 15% = 25 percentage points
- This suggests the company is a smaller player

Step 2: Consider premium product implications
- Premium products typically require: strong brand trust, established reputation, quality perception
- Risks: Could dilute brand if current products aren't seen as high-quality
- Benefits: Higher margins, new customer segment, brand elevation

Step 3: Evaluate prerequisites for success
- Do customers trust this brand for premium offerings?
- Does the company have resources to maintain premium quality?
- Is there market demand for another premium option?

Step 4: Alternative strategies to consider
- Option A: Strengthen core products to gain market share first
- Option B: Launch premium line to differentiate and build brand value
- Option C: Focus on niche segments where they can lead

Step 5: Make a recommendation
- Recommendation: Proceed cautiously with premium line IF:
  * Current products have strong quality ratings
  * Customer research shows demand
  * Company can maintain premium standards
- Otherwise: Build market share with core products first

Answer: It depends on brand strength and resources, but generally a company should establish stronger market position (20%+ share) before launching premium offerings, unless they're targeting a completely new customer segment.
```

---

## Context Window Management and Optimization

### Understanding
- **Context window limits**: Models have a maximum token limit (e.g., 200K tokens for Claude Sonnet)
- **Tokens include everything**: Input prompt, examples, and output all count toward the limit
- **Earlier context matters**: Important information should be placed strategically
- **Compression techniques**: Summarize less critical information to save space
- **Remove redundancy**: Don't repeat information unnecessarily

### Example
```
BAD (Redundant):
The customer is named John. John's account number is 12345. John called about a billing issue. John said the charge was incorrect. John wants a refund.

GOOD (Optimized):
Customer: John (Account #12345)
Issue: Billing - incorrect charge, requesting refund
```

**Optimization Strategy Example:**
```
Instead of including 50 full customer reviews, provide:
- Summary statistics (avg rating, common themes)
- 3-5 representative examples
- Key quotes that illustrate main points
```

---

## Temperature, Top-p, and Other Parameters

### Temperature
- **Controls randomness**: Range from 0.0 to 1.0 (sometimes higher)
- **Low temperature (0.0-0.3)**: More focused, deterministic, and consistent outputs
- **Medium temperature (0.4-0.7)**: Balanced creativity and coherence
- **High temperature (0.8-1.0)**: More creative, diverse, and unpredictable outputs
- **Use case specific**: Technical tasks need low temp, creative writing needs higher temp

**Example Use Cases:**
```
Temperature 0.0: "Extract the date from this invoice" (need exact, consistent results)
Temperature 0.7: "Write a product description" (want some creativity but still professional)
Temperature 1.0: "Generate creative story ideas" (maximize diversity and originality)
```

### Top-p (Nucleus Sampling)
- **Alternative to temperature**: Controls diversity by probability mass
- **Range**: 0.0 to 1.0
- **Low top-p (0.1-0.3)**: Only considers most likely tokens (focused)
- **High top-p (0.9-1.0)**: Considers broader range of tokens (diverse)
- **Often used with temperature**: Can combine both parameters for fine control

**Example:**
```
Top-p = 0.1: Model only considers tokens that make up the top 10% probability mass
Result: Very conservative, predictable completions

Top-p = 0.9: Model considers tokens that make up 90% probability mass
Result: More varied and creative completions
```

### Other Important Parameters
- **Max tokens**: Limits the length of the response
- **Stop sequences**: Tokens/strings that end generation when encountered
- **Frequency penalty**: Reduces repetition of tokens
- **Presence penalty**: Encourages discussing new topics

---

## Basic Prompt Engineering Techniques

### System Prompts vs User Prompts

#### System Prompts
- **Sets overall behavior**: Defines the AI's role, personality, and constraints
- **Persistent instructions**: Applies to all interactions in a session
- **Background context**: The AI refers to this throughout the conversation
- **Not visible to end users**: In application contexts, users typically don't see this

**Example:**
```
System Prompt:
You are a professional financial advisor with 20 years of experience. You provide conservative, risk-aware advice. Always disclose that you're an AI and recommend consulting with a human financial professional for major decisions. Use clear, jargon-free language.
```

#### User Prompts
- **Specific requests**: The actual questions or tasks from the user
- **Varies by interaction**: Changes with each message
- **Contains immediate context**: Includes the specific information needed for this task
- **User-facing**: This is what the end user types or says

**Example:**
```
User Prompt:
I have $10,000 to invest and I'm 30 years old. Should I put it all in stocks?
```

### Role-based Prompting

#### Understanding
- **Assigns an expert persona**: Tells the AI to respond as a specific professional or character
- **Improves response quality**: The AI tailors its knowledge and tone to the role
- **Sets appropriate scope**: Defines what the AI should and shouldn't do
- **Creates consistency**: Maintains a coherent perspective throughout

#### Example
```
Act as a senior software architect reviewing code.

Code to review:
```python
def calc(a,b):
    return a+b
```

Please provide:
1. Code quality assessment
2. Naming convention improvements
3. Documentation suggestions
4. Scalability considerations
```

**Another Example:**
```
You are a patient and encouraging elementary school teacher explaining fractions to a 4th grader who struggles with math. Use simple analogies and positive reinforcement.

Explain: Why is 1/2 larger than 1/4?
```

### Output Formatting

#### Understanding
- **Specify the structure**: Tell the AI exactly how to format the response
- **Use examples**: Show the desired format when possible
- **Request specific formats**: JSON, XML, tables, lists, etc.
- **Include constraints**: Character limits, section requirements, etc.
- **Be explicit about delimiters**: Define what separates different parts

#### Example 1: JSON Output
```
Extract information from this text and return it in JSON format:

Text: "Sarah Johnson, age 34, lives in Seattle and works as a data scientist at TechCorp."

Return format:
{
  "name": "string",
  "age": number,
  "location": "string",
  "occupation": "string",
  "company": "string"
}
```

#### Example 2: With code

from openai import OpenAI
client = OpenAI()

def generate_response(user_query):
    messages = [
        {"role": "system", "content": "You are a friendly AI tutor. Keep answers simple."},
        {"role": "user", "content": user_query}   # ← incoming query
    ]

    resp = client.chat.completions.create(
        model="gpt-4.1-mini",
        messages=messages    )
    return resp.choices[0].message.content


# Incoming user message
user_query = "Explain backpropagation in one paragraph."

print(generate_response(user_query))

```

---

## C.R.A.F.T. Framework for Prompting

The C.R.A.F.T. framework is a structured approach to creating effective prompts that consistently produce high-quality outputs.

### C - Context
- **Provide background information**: Give the AI relevant context about the situation
- **Set the scene**: Explain what's happening and why this task matters
- **Include constraints**: Mention any limitations, requirements, or special considerations
- **Define the audience**: Specify who will use or read the output

### R - Role
- **Assign an expert persona**: Tell the AI what role to adopt
- **Define expertise level**: Specify the depth of knowledge needed
- **Set the perspective**: Determine the viewpoint (first-person, third-person, etc.)
- **Establish tone**: Professional, casual, technical, friendly, etc.

### A - Action
- **Specify the task clearly**: Use action verbs (analyze, create, summarize, compare)
- **Break down complex tasks**: Divide into subtasks if needed
- **Be explicit about steps**: Tell the AI exactly what to do
- **Define success criteria**: Explain what a good output looks like

### F - Format
- **Specify output structure**: Define how the response should be organized
- **Request specific formats**: JSON, markdown, bullet points, paragraphs, tables
- **Set length requirements**: Word count, character limits, number of items
- **Include templates**: Show examples of the desired format

### T - Target
- **Define the goal**: What should the output achieve?
- **Specify desired outcomes**: What should happen as a result?
- **Set quality standards**: Level of detail, accuracy, completeness
- **Include success metrics**: How will you know if it worked?

### Complete C.R.A.F.T. Example

```
CONTEXT:
Our SaaS company is launching a new project management tool targeting remote teams of 10-50 people. We're competing with established players like Asana and Monday.com. Our unique selling point is AI-powered workload balancing. We need marketing copy for our landing page hero section.

ROLE:
Act as a senior SaaS marketing copywriter with 10 years of experience in B2B technology. You specialize in conversion-focused landing page copy and understand the remote work market deeply.

ACTION:
Write a compelling hero section that includes:
1. A headline that communicates our unique value proposition
2. A subheadline that addresses the main pain point
3. A clear call-to-action
4. Use persuasive but not hyperbolic language
5. Focus on benefits, not just features

FORMAT:
Structure your response as:
HEADLINE: [40-60 characters]
SUBHEADLINE: [120-150 characters]
CTA BUTTON TEXT: [2-4 words]
SUPPORTING TEXT: [30-40 words below the CTA]

TARGET:
The goal is to increase free trial signups by 25%. The copy should resonate with project managers and team leads who are frustrated with manual workload distribution and team burnout. Success means visitors immediately understand how we solve their problem and feel compelled to try the product.
```

### C.R.A.F.T. Example 2: Technical Task

```
CONTEXT:
I'm a junior developer working on an e-commerce API. We're experiencing slow response times on our product search endpoint when users apply multiple filters (category, price range, rating). The database has 500,000 products. Current average response time is 3.2 seconds, but we need it under 500ms.

ROLE:
You are a senior backend engineer with expertise in API optimization, database indexing, and caching strategies. You have experience scaling e-commerce platforms.

ACTION:
1. Analyze the likely performance bottlenecks
2. Suggest 3-5 specific optimization strategies
3. Prioritize them by impact vs. implementation effort
4. Explain the technical reasoning for each suggestion
5. Highlight any trade-offs or risks

FORMAT:
For each optimization strategy, provide:
- **Strategy Name**
- Impact: [High/Medium/Low]
- Effort: [High/Medium/Low]
- Description: [2-3 sentences]
- Implementation hint: [1 sentence]
- Trade-offs: [1 sentence]

TARGET:
The goal is to get actionable recommendations that I can present to my team lead. Solutions should be practical for a mid-sized team to implement within 2-3 sprints. The recommendations should consider both immediate wins and longer-term architectural improvements.
```

### C.R.A.F.T. Example 3: Creative Task

```
CONTEXT:
I'm writing a science fiction short story for a competition that focuses on "technology and humanity." The story is set 50 years in the future where people can upload their consciousness to a digital realm, but the process is one-way—once you upload, you can never return to a physical body. The competition judges prefer character-driven stories over plot-heavy ones.

ROLE:
You are an award-winning science fiction author known for exploring philosophical questions through relatable characters. Your writing style is reminiscent of Ted Chiang and Ursula K. Le Guin—thoughtful, emotionally resonant, and focused on the human condition.

ACTION:
1. Create a compelling protagonist who is deciding whether to upload
2. Develop their internal conflict with specific personal stakes
3. Introduce one other key character who influences their decision
4. Suggest a meaningful ending that doesn't provide a simple answer
5. Avoid common sci-fi clichés (evil corporations, dystopian government, etc.)

FORMAT:
Provide:
**Character Profile:**
- Name and age
- Background (2-3 sentences)
- Core motivation

**Central Conflict:**
(3-4 sentences describing the emotional dilemma)

**Key Relationship:**
(2-3 sentences about the other character and their significance)

**Story Arc Suggestion:**
- Opening scene idea
- Midpoint crisis
- Ending concept (open or resolved)

TARGET:
The goal is to create a story framework that explores the question "What makes us human?" in a nuanced way. The story should make readers reflect on consciousness, mortality, and connection. Success means crafting characters the audience cares about deeply within the first page, with a central dilemma that has no easy answer.
```

---

## Summary

Effective prompt engineering combines:
1. **Clear structure** and formatting
2. **Appropriate prompting technique** (zero-shot, few-shot, or chain-of-thought)
3. **Efficient context management** to stay within limits
4. **Optimal parameter settings** (temperature, top-p) for your use case
5. **Well-crafted system and user prompts** with proper role assignment
6. **Explicit output formatting** to get consistent, usable results
7. **C.R.A.F.T. Framework** for comprehensive, structured prompts

**Quick Reference: When to Use What**

| Technique | Best For | Example Use Case |
|-----------|----------|------------------|
| Zero-shot | Simple, clear tasks | "Translate this to Spanish" |
| Few-shot | Pattern-based tasks | Data extraction, formatting |
| Chain-of-Thought | Complex reasoning | Math, logic, analysis |
| C.R.A.F.T. | High-stakes, detailed work | Marketing copy, technical specs |
| Low Temperature | Consistent, factual output | Documentation, data processing |
| High Temperature | Creative, varied output | Brainstorming, storytelling |

Practice and iteration are key—test different approaches and refine based on results!