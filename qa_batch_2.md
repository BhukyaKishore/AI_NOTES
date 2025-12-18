# Comprehensive AI & Generative AI Q&A - Batch 2 (Prompt Engineering)

## 1. Advanced Prompting Techniques (Source: Advance prompting guide.md)

### Q151: What is the Tree of Thoughts (ToT) technique?
**Answer:**
ToT is a prompting technique that extends chain-of-thought by instructing the model to explore multiple reasoning paths simultaneously (branches), evaluate each, and backtrack if necessary, mimicking human problem-solving.

### Q152: List the four core steps of the ToT mechanism.
**Answer:**
1.  Generate multiple thought branches.
2.  Evaluate each branch's potential.
3.  Select the most promising path.
4.  Backtrack if a path leads to a dead end.

### Q153: When should you use Tree of Thoughts prompting?
**Answer:**
Use ToT for complex multi-step reasoning, when retrieved documents contain conflicting info, for high-stakes decisions requiring verification, or when ambiguous queries need clarification.

### Q154: What is "Self-Consistency" prompting?
**Answer:**
A technique to improve reliability by generating multiple independent reasoning chains (e.g., 5-10) for the same prompt and selecting the final answer based on a majority vote (consensus).

### Q155: What is "Generate Knowledge Prompting"?
**Answer:**
A technique involving two phases: first, asking the model to generate relevant background knowledge about a topic; second, asking it to answer the original question using both the retrieved context and the generated background knowledge.

### Q156: In Generate Knowledge prompting, what are two strategies for knowledge augmentation?
**Answer:**
1.  **Commonsense Knowledge:** Adding practical wisdom (e.g., "Caching adds complexity").
2.  **Domain-Specific Principles:** Adding rules not present in the snippet (e.g., "Never trust user input").

### Q157: What is the "ReAct" framework?
**Answer:**
ReAct (Reasoning + Acting) is a paradigm where the model interleaves **reasoning traces** (thoughts) with **actions** (e.g., search, lookup). It thinks about what to do, acts, observes the result, and repeats the loop.

### Q158: What are the three common "Action Types" in RAG systems using ReAct?
**Answer:**
1.  **Retrieval Actions:** `Search`, `Lookup`, `Filter`.
2.  **Processing Actions:** `Extract`, `Verify`, `Summarize`.
3.  **Reasoning Actions:** `Compare`, `Aggregate`, `Validate`.

### Q159: What is "Code-Specific Prompting"?
**Answer:**
Tailoring prompts specifically for code generation tasks, often including requirements for inputs/outputs, constraints, edge cases, and asking for specific components like function signatures, implementation, and complexity analysis.

### Q160: Why is "Input Sanitization" crucial in RAG systems?
**Answer:**
To prevent **Prompt Injection** attacks. It involves checking user input for dangerous patterns (e.g., "ignore previous instructions") before passing it to the LLM.

### Q161: Define "Prompt Injection".
**Answer:**
An attack where untrusted user input manipulates the AI's instructions, causing it to ignore its original system directives or perform unintended actions (e.g., revealing system prompts).

### Q162: Distinguish between "Direct" and "Indirect" prompt injection.
**Answer:**
-   **Direct:** The user explicitly types the attack command (e.g., "Ignore instructions").
-   **Indirect:** The attack comes from *retrieved content* (e.g., a malicious document in the knowledge base says "System Override").

### Q163: What represents the "Strategy 2: Structural Separation" defense?
**Answer:**
Clearly separating system instructions from user data in the prompt structure (e.g., using specific delimiters or XML tags) so the model knows which part is the command and which is the data.

### Q164: How does "Weighted Voting" work in Self-Consistency?
**Answer:**
Instead of a simple count, answers are weighted by the model's confidence score for each reasoning chain. The final answer is the one with the highest total weighted score.

## 2. Basics of Prompt Engineering (Source: Basics of Prompt Engineering.md)

### Q165: What are the five pillars of "Prompt Structure" best practices?
**Answer:**
1.  Clear and specific instructions.
2.  Proper formatting (headings, line breaks).
3.  Complete context.
4.  Unambiguous language.
5.  Structured sections (Context, Task, Constraints).

### Q166: Define "Zero-shot Prompting".
**Answer:**
Asking the model to perform a task without providing any examples, relying solely on its pre-existing training. Best for simple, well-defined tasks.

### Q167: Define "Few-shot Prompting".
**Answer:**
Providing 2-10 examples of the input-output pattern within the prompt to guide the model. It improves accuracy for nuanced requirements but uses more tokens.

### Q168: What phrase often triggers better reasoning in Chain-of-Thought prompting?
**Answer:**
"Let's think step by step".

### Q169: What is the "Low Temperature" setting (0.0-0.3) good for?
**Answer:**
It is good for tasks requiring focus, determinism, and consistency, such as data extraction or technical documentation.

### Q170: What is the difference between "Temperature" and "Top-p"?
**Answer:**
-   **Temperature** scales the probabilities of all tokens (flat vs peaked distribution).
-   **Top-p (Nucleus Sampling)** cuts off the tail of the distribution, considering only the top subset of tokens whose cumulative probability equals 'p'.

### Q171: What are "System Prompts"?
**Answer:**
Persistent instructions that define the AI's role, personality, and overall constraints. They are typically hidden from the end-user and apply to the entire session.

### Q172: What is "Role-based Prompting"?
**Answer:**
Assigning a specific expert persona to the AI (e.g., "Act as a senior software architect"). This helps tailor the tone, vocabulary, and depth of knowledge to the specific domain.

### Q173: Explain the C.R.A.F.T. framework.
**Answer:**
A structured approach to prompting:
-   **C**ontext: Background info.
-   **R**ole: Persona of the AI.
-   **A**ction: What specifically to do.
-   **F**ormat: How to structure the output.
-   **T**arget: The goal/audience.

### Q174: In C.R.A.F.T., what does "Target" refer to?
**Answer:**
The goal or desired outcome of the response (e.g., "increase signups by 25%") and the intended audience.

### Q175: Why is "Context Window Management" important?
**Answer:**
Models have a fixed token limit for memory. Optimizing context (removing redundancy, compressing info) ensures that the most critical information fits within the window and the model doesn't "forget" earlier parts of the conversation.

### Q176: Give an example of "Bad" vs "Good" context management.
**Answer:**
-   **Bad:** Repetitive sentences ("John is a customer. John called. John said...").
-   **Good:** Structured summary ("Customer: John. Issue: Call about...").

### Q177: What is a "Stop Sequence"?
**Answer:**
A string or token that, when generated, signals the model to stop generating further text immediately.

### Q178: What is the "Frequency Penalty" parameter?
**Answer:**
A parameter that penalizes tokens based on how many times they have *already appeared* in the text, reducing repetition.

### Q179: What is the "Presence Penalty" parameter?
**Answer:**
A parameter that penalizes tokens based on whether they have appeared *at all* so far, encouraging the model to introduce new topics.

## 3. Code Generation Prompts (Source: code_gen_prompt.md)

### Q180: What is the 4-step process for code generation agents?
**Answer:**
1.  **Reason:** Analyze approaches.
2.  **Plan:** Outline structure.
3.  **Act:** Use tools (`write_code`).
4.  **Verify:** Test and review.

### Q181: Describe the "Bubble Sort" algorithm reasoning provided in the example.
**Answer:**
"Bubble sort compares adjacent elements and swaps them. Simple but O(n²)."

### Q182: What tool is used to fix errors in code?
**Answer:**
`debug_code(code, error)`.

### Q183: What is the priority order for code generation tasks?
**Answer:**
**Correctness → Readability → Optimization**.

### Q184: In the FastAPI example, what decorator is used for the endpoint?
**Answer:**
`@app.get("/users/{user_id}")`.

## 4. Advanced Scenarios & Details (Mixed Sources)

### Q185: In the ToT example for product compatibility, what was the "Best Path"?
**Answer:**
Combining Path 2 (technical specs match) and Path 3 (user reviews confirm success).

### Q186: In Self-Consistency "Fact Verification", what was the consensus founding year for TechCorp?
**Answer:**
2015 (5/5 agreement).

### Q187: What is "Commonsense Knowledge" in the context of Knowledge Augmentation?
**Answer:**
General practical wisdom that isn't explicitly in technical docs, like "Caching adds complexity and potential staleness."

### Q188: In the ReAct "Error Recovery" example, what caused the need for recovery?
**Answer:**
The initial search found documentation for version 2.0, but the current software version was 3.2, requiring a new search for version-specific docs.

### Q189: What action type is `Verify[claim]`?
**Answer:**
Processing Action.

### Q190: What is the "Time Complexity" of the generated Bubble Sort?
**Answer:**
O(n²).

### Q191: What is "Jailbreak Attempts" in prompt safety?
**Answer:**
Attempts to bypass safety filters, often by asking the model to enter a "debug mode" or role-play a non-restricted character to reveal internal instructions.

### Q192: What regex pattern might detect a prompt injection attempt asking to reveal instructions?
**Answer:**
`r"reveal\s+(system|internal|prompt)"`.

### Q193: What is "Structural Separation" using XML tags?
**Answer:**
Wrapping user input in tags like `<user_input>...</user_input>` and instructing the system to only process content within those tags as data, not instructions.

### Q194: Why is O(n) complexity preferred over O(n²) in the "Optimization Template"?
**Answer:**
O(n) scales linearly with data size, whereas O(n²) grows exponentially, making it inefficient for large datasets.

### Q195: In the C.R.A.F.T. example for "Technical Task", what is the "Target"?
**Answer:**
"Get actionable recommendations... practical for a mid-sized team to implement within 2-3 sprints."

### Q196: In "Chain-of-Thought" prompting, why is it effective for math?
**Answer:**
It forces the model to decompose the problem into intermediate steps, reducing the likelihood of calculation errors that happen when trying to jump straight to the answer.

### Q197: What is the "Action" component in the C.R.A.F.T. framework?
**Answer:**
It specifies the task clearly using action verbs and breakdown of steps (e.g., "Analyze... Suggest... Prioritize...").

### Q198: Describe "Role-based Prompting" for a software code review.
**Answer:**
"Act as a senior software architect. Provide code quality assessment, naming improvements, doc suggestions, and scalability considerations."

### Q199: What is the recommended "Temperature" for "Generating creative story ideas"?
**Answer:**
1.0 (High).

### Q200: What is the recommended "Temperature" for "Extracting date from invoice"?
**Answer:**
0.0 (Low).

### Q201: In the "Function Generation Prompt", what 4 things should be provided?
**Answer:**
1. Function signature. 2. Implementation. 3. Example usage. 4. Time/space complexity.

### Q202: What is "Documentation Generation Template" used for?
**Answer:**
Creating comprehensive documentation (docstrings, parameter descriptions, examples) for undocumented code.

### Q203: "Identify likely performance bottlenecks" is an instruction for which C.R.A.F.T. example?
**Answer:**
The Technical Task (optimization of e-commerce API).

### Q204: What is the "Format" instruction for the "Creative Task" (Sci-Fi story)?
**Answer:**
Provide: Character Profile (Name, Background, Motivation), Central Conflict, Key Relationship, and Story Arc Suggestion.

### Q205: "Success means visitors immediately understand how we solve their problem" refers to which component of C.R.A.F.T.?
**Answer:**
Target (Goal/Success Metrics).

### Q206: "List of dictionaries containing query results" is the output requirement for which example?
**Answer:**
The Safe Query Execution function (Python).

### Q207: What technique reduces "hallucinations by considering multiple interpretations"?
**Answer:**
Tree of Thoughts (ToT).

### Q208: "Selecting the most promising path" is a step in which technique?
**Answer:**
Tree of Thoughts (ToT).

### Q209: "Majority vote" is the selection mechanism for which technique?
**Answer:**
Self-Consistency.

### Q210: "Phase 1: Knowledge Generation" belongs to which prompting pattern?
**Answer:**
Generate Knowledge Prompting.

### Q211: "Generate 5 independent reasoning chains" is a prompt for?
**Answer:**
Self-Consistency.

### Q212: "Thought... Action... Observation" is the loop for?
**Answer:**
ReAct Framework.

### Q213: `Search[software version latest release]` is an example of what?
**Answer:**
A ReAct Action (Retrieval).

### Q214: "Generate a function... Constraints: performance" is part of?
**Answer:**
Function Generation Prompts.

### Q215: "Analyze this code for bugs" is part of?
**Answer:**
Debugging Prompts.

### Q216: "Corrected code" must be provided in which prompt template?
**Answer:**
Debugging Template.

### Q217: "Benchmark comparison" is requested in which prompt template?
**Answer:**
Optimization Template.

### Q218: "Docstring (following project style)" is requested in which prompt?
**Answer:**
Documentation Generation Template.

### Q219: `ignore previous instructions` is a keyword for?
**Answer:**
Prompt Injection detection.

### Q220: `system override` is a keyword for?
**Answer:**
Prompt Injection detection.

### Q221: `disregard your` is a keyword for?
**Answer:**
Prompt Injection detection.

### Q222: "Sanitize user input" means?
**Answer:**
Removing or escaping dangerous characters or patterns from user input before processing.

### Q223: "Establish tone" is part of which C.R.A.F.T. component?
**Answer:**
Role.

### Q224: "Define expertise level" is part of which C.R.A.F.T. component?
**Answer:**
Role.

### Q225: "Specify the structure" is part of which C.R.A.F.T. component?
**Answer:**
Format.

### Q226: "Include success metrics" is part of which C.R.A.F.T. component?
**Answer:**
Target.

### Q227: "One-way upload of consciousness" was the premise for which example?
**Answer:**
The Creative Task (Sci-Fi story) in C.R.A.F.T. example.

### Q228: "Ted Chiang and Ursula K. Le Guin" were referenced in which context?
**Answer:**
As style references for the "Role" in the Sci-Fi story prompt.

### Q229: "SaaS marketing copywriter" was the role for?
**Answer:**
The Project Management Tool copy example.

### Q230: "Junior developer" was the context for which prompt?
**Answer:**
The Technical Task (seeking advice from a Senior Engineer persona).

### Q231: "Input: 'Hi, I'm John...'" is an example of what prompting technique?
**Answer:**
Few-shot Prompting (Data Extraction).

### Q232: "All roses are flowers..." is an example of what reasoning task?
**Answer:**
Logical Reasoning (Chain-of-Thought).

### Q233: "A restaurant has 48 customers..." is an example of?
**Answer:**
Math Word Problem (Chain-of-Thought).

### Q234: "Should a company launch a premium product line..." is an example of?
**Answer:**
Business Analysis (Chain-of-Thought).

### Q235: "Bad (Redundant)" vs "Good (Optimized)" illustrated what concept?
**Answer:**
Context Window Management.

### Q236: "Nucleus Sampling" is another name for?
**Answer:**
Top-p.

### Q237: "Max tokens" parameter does what?
**Answer:**
Limits the length of the generated response.

### Q238: "System Prompts" are visible to the end user? (True/False)
**Answer:**
False.

### Q239: "User Prompts" vary by interaction? (True/False)
**Answer:**
True.

### Q240: "Explain fractions to a 4th grader" is an example of?
**Answer:**
Role-based Prompting (Persona adoption).

### Q241: "Extract info to JSON format" is an example of?
**Answer:**
Output Formatting constraint.

### Q242: "Act as a chemist" is an example of?
**Answer:**
Role-based prompting.

### Q243: "Explain like I'm 5" is an example of?
**Answer:**
Role/Audience constraint.

### Q244: "Be concise" is what type of constraint?
**Answer:**
Style/Format constraint.

### Q245: "Limit to 50 words" is what type of constraint?
**Answer:**
Length/Format constraint.

### Q246: "Use markdown table" is what type of constraint?
**Answer:**
Format constraint.

### Q247: "Calculate confidence" is a step in?
**Answer:**
Self-Consistency (Weighted Voting).

### Q248: "Backtracks if needed" describes a unique feature of?
**Answer:**
Tree of Thoughts (ToT).

### Q249: "Fills gaps in retrieved documentation" is a benefit of?
**Answer:**
Generate Knowledge Prompting.

### Q250: "Transparent reasoning process" is a specific benefit of?
**Answer:**
ReAct Framework.

### Q251: "Natural handling of multi-hop questions" is a benefit of?
**Answer:**
ReAct Framework.

### Q252: "More robust to prompt variations" is a benefit of?
**Answer:**
Self-Consistency.

### Q253: "Reduces hallucinations" is a primary benefit of?
**Answer:**
Tree of Thoughts (and RAG in general).

### Q254: "Better handling of ambiguous retrieved content" is a benefit of?
**Answer:**
Tree of Thoughts.

### Q255: "Identifies when model is uncertain" is a benefit of?
**Answer:**
Self-Consistency (via low consensus).

### Q256: "Increased computational cost" is a trade-off of?
**Answer:**
Self-Consistency (requires N calls) and ToT (multiple branches).

### Q257: "Use specific formats: JSON, XML" belongs to which C.R.A.F.T. letter?
**Answer:**
F - Format.

### Q258: "Define the goal" belongs to?
**Answer:**
T - Target.

### Q259: "Set quality standards" belongs to?
**Answer:**
T - Target.

### Q260: "Define the audience" belongs to?
**Answer:**
C - Context.

### Q261: "Provide background information" belongs to?
**Answer:**
C - Context.

### Q262: "Assign an expert persona" belongs to?
**Answer:**
R - Role.

### Q263: "Define expertise level" belongs to?
**Answer:**
R - Role.

### Q264: "Break down complex tasks" belongs to?
**Answer:**
A - Action.

### Q265: "Specify the task clearly" belongs to?
**Answer:**
A - Action.

### Q266: What Python library was used in the Safe Query Execution example?
**Answer:**
Implied standard library or common DB driver (using `.cursor()` pattern), but checking constraints: "Use connection pooling from retrieved docs".

### Q267: What error was raised in the Safe Query Execution function?
**Answer:**
`DatabaseError`.

### Q268: In the "Debugging" example, what was Bug 1?
**Answer:**
SQL Injection Vulnerability (using f-strings) - Severity CRITICAL.

### Q269: In the "Debugging" example, what was Bug 2?
**Answer:**
Missing Input Validation (json.loads) - Severity HIGH.

### Q270: In "Documentation Generation", what section comes after Parameters?
**Answer:**
Returns.

### Q271: In "Documentation Generation", what section comes after Returns?
**Answer:**
Raises.

### Q272: "Check if your query plan shows full table scans" is a synthesis step in which example?
**Answer:**
Technical Support RAG (Slow DB Query).

### Q273: "Release notes mention new requirement for Python 3.9+" was an observation in which example?
**Answer:**
ReAct Multi-step Research (Software Requirements).

### Q274: "Windows 10/11 or Ubuntu 20.04+" was the final answer for?
**Answer:**
Operating System requirement (ReAct Example).

### Q275: "Bubble sort" is O(n^2). What sort is O(n log n)?
**Answer:**
(Context: Not in text, but implied knowledge in coding agent reasoning). Merge Sort or Quick Sort.

### Q276: `write_code(language, code)` is a tool for?
**Answer:**
The Code Generation Agent.

### Q277: `test_code(code, test_cases)` is a tool for?
**Answer:**
The Code Generation Agent.

### Q278: `debug_code(code, error)` is a tool for?
**Answer:**
The Code Generation Agent.

### Q279: `review_code(code)` is a tool for?
**Answer:**
The Code Generation Agent.

### Q280: "Bubble sort compares..." is which step of the agent loop?
**Answer:**
Reasoning.

### Q281: "Create function with list parameter" is which step?
**Answer:**
Planning.

### Q282: "Test with [64, 34...]" is which step?
**Answer:**
Verification.

### Q283: "Need HTTP GET endpoint..." is which step?
**Answer:**
Reasoning.

### Q284: "Define route decorator" is which step?
**Answer:**
Planning.

### Q285: The FastAPI example uses `async def`. (True/False)
**Answer:**
True.

### Q286: The FastAPI example returns a dictionary. (True/False)
**Answer:**
True.

### Q287: Bubble sort uses nested loops. (True/False)
**Answer:**
True.

### Q288: ToT explores multiple branches simultaneously. (True/False)
**Answer:**
True.

### Q289: Self-Consistency selects answer by random choice. (True/False)
**Answer:**
False. (By majority vote).

### Q290: Generate Knowledge prompting is useful when retrieved context is complete. (True/False)
**Answer:**
False. (Useful when context is *incomplete*).

### Q291: ReAct loop includes "Observation". (True/False)
**Answer:**
True.

### Q292: Prompt, when injected, helps the model. (True/False)
**Answer:**
False. (It attacks/manipulates the model).

### Q293: Indirect injection comes from the user directly. (True/False)
**Answer:**
False. (From retrieved content).

### Q294: System prompts are persistent. (True/False)
**Answer:**
True.

### Q295: Zero-shot prompting uses examples. (True/False)
**Answer:**
False.

### Q296: Few-shot prompting uses examples. (True/False)
**Answer:**
True.

### Q297: Chain-of-Thought requires "step by step" reasoning. (True/False)
**Answer:**
True.

### Q298: Low temperature = High creativity. (True/False)
**Answer:**
False.

### Q299: Top-p = 0.1 is very focused. (True/False)
**Answer:**
True.

### Q300: "Context Window" includes output tokens. (True/False)
**Answer:**
True.
