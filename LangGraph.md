# 🔗 LangGraph: Complete Guide for Building AI Agents

## 📚 Table of Contents
- [What is LangGraph?](#what-is-langgraph)
- [Core Concepts](#core-concepts)
- [Key Components](#key-components)
- [State Management](#state-management)
- [Building Your First Graph](#building-your-first-graph)
- [Advanced Features](#advanced-features)
- [Complete Code Examples](#complete-code-examples)
- [LangGraph vs LangChain](#langgraph-vs-langchain)
- [Real-World Use Cases](#real-world-use-cases)

---

## 🤔 What is LangGraph?

LangGraph is a low-level orchestration framework for building, managing, and deploying long-running, stateful agents using large language models. It's part of the LangChain ecosystem but can be used independently.

### Why LangGraph?

Traditional LangChain agents follow **linear chains** - one step after another. But real-world AI applications need:

- **🔄 Cycles**: Agents that can loop back and retry
- **🎯 Conditional Logic**: Different paths based on results
- **💾 Persistent State**: Memory that survives across steps
- **👤 Human-in-the-Loop**: Pause for human approval
- **🔍 Complex Workflows**: Multi-agent collaboration

**LangGraph solves these challenges by treating your AI workflow as a graph!**

---

## 🧠 Core Concepts

### 1. **Graph Structure**

In LangGraph, each node represents an LLM agent or function, and edges are the communication channels between these agents.

```
    START
      ↓
   [Node A]  ← Processes input
      ↓
   [Node B]  ← Generates response
      ↓
     END
```

### 2. **Graph Types**

Directed graphs have edges with a direction indicating the flow or relationship between nodes:

- **Linear Flow**: A → B → C → END
- **Conditional Flow**: If X, go to A, else go to B
- **Cyclic Flow**: A → B → C → back to A (with conditions)
- **Multi-Agent**: Parallel execution of multiple agents

---

## 🔧 Key Components

### 1. **State** 📊

State contains all the data and context available to different entities, sharing data and context among all nodes and edges in a graph.

**Think of State as the "Memory" of your graph**

```python
from typing import TypedDict, List

class AgentState(TypedDict):
    messages: List[str]      # Conversation history
    current_task: str        # What we're doing now
    results: dict            # Data collected
    iteration: int           # Loop counter
```

**Key State Features:**
- Shared across all nodes
- Automatically managed by LangGraph
- Can be persisted to databases
- Supports complex data types

### 2. **Nodes** 🎯

Nodes represent individual components or agents within an AI workflow, acting as actors that interact with each other.

**A node is just a Python function that:**
- Takes `state` as input
- Returns updated state

```python
def my_node(state: AgentState) -> dict:
    # Do some work
    result = process_data(state['current_task'])
    
    # Return state updates
    return {
        "messages": state["messages"] + [result],
        "iteration": state["iteration"] + 1
    }
```

**Node Types:**
- **Regular Node**: Any Python function
- **LLM Node**: Calls language model
- **Tool Node**: Executes external tools
- **Conditional Node**: Makes decisions

### 3. **Edges** 🔗

Edges are functions that determine which node to execute next based on the current state, and can be conditional branches or fixed transitions.

**Two Types of Edges:**

**a) Normal Edges** (Fixed paths):
```python
graph.add_edge("node_a", "node_b")  # Always go from A to B
graph.add_edge("node_b", END)        # Always end after B
```

**b) Conditional Edges** (Dynamic routing):
```python
def router(state: AgentState) -> str:
    if state["iteration"] > 5:
        return "end"
    elif state["needs_tool"]:
        return "tool_node"
    else:
        return "llm_node"

graph.add_conditional_edges(
    "decision_node",
    router,
    {
        "end": END,
        "tool_node": "tool_node",
        "llm_node": "llm_node"
    }
)
```

### 4. **StateGraph** 📈

The main object that orchestrates everything:

```python
from langgraph.graph import StateGraph, START, END

# Create graph
workflow = StateGraph(AgentState)

# Add nodes
workflow.add_node("process", process_node)
workflow.add_node("generate", generate_node)

# Add edges
workflow.add_edge(START, "process")
workflow.add_edge("process", "generate")
workflow.add_edge("generate", END)

# Compile
app = workflow.compile()
```

---

## 💾 State Management

### State Schema Design

```python
from typing import TypedDict, Annotated, Sequence
from langchain_core.messages import BaseMessage
import operator

class GraphState(TypedDict):
    # Messages list with reducer
    messages: Annotated[Sequence[BaseMessage], operator.add]
    
    # Simple fields
    user_input: str
    final_answer: str
    
    # Counter
    iterations: int
    
    # Flags
    needs_human_review: bool
```

### State Reducers

Control how state updates are merged:

```python
# Add to list (default for lists)
messages: Annotated[List[str], operator.add]

# Replace completely
current_task: str

# Custom reducer
def custom_reducer(existing, new):
    return existing + new

counter: Annotated[int, custom_reducer]
```

### Persistence with Checkpointers

The easiest way to add persistence to interactions with LangGraph agents is via checkpointers, by passing a memory object to the checkpointer attribute while compiling:

```python
from langgraph.checkpoint.memory import MemorySaver

# Create memory
memory = MemorySaver()

# Compile with memory
app = workflow.compile(checkpointer=memory)

# Use with thread_id
config = {"configurable": {"thread_id": "user_123"}}
result = app.invoke({"input": "Hello"}, config)
```

**Supported Storage:**
- **In-Memory**: `MemorySaver()` (for development)
- **SQLite**: File-based persistence
- **PostgreSQL**: Production databases
- **MongoDB**: NoSQL storage
- **Cloud Storage**: S3, GCS, Azure Blob

---

## 🚀 Building Your First Graph

### Example 1: Simple Linear Workflow

```python
from langgraph.graph import StateGraph, START, END
from typing import TypedDict

# 1. Define State
class State(TypedDict):
    input: str
    output: str

# 2. Define Nodes
def process_input(state: State) -> dict:
    processed = state["input"].upper()
    return {"output": processed}

def add_greeting(state: State) -> dict:
    result = f"Hello! {state['output']}"
    return {"output": result}

# 3. Build Graph
workflow = StateGraph(State)
workflow.add_node("process", process_input)
workflow.add_node("greet", add_greeting)

# 4. Add Edges
workflow.add_edge(START, "process")
workflow.add_edge("process", "greet")
workflow.add_edge("greet", END)

# 5. Compile
app = workflow.compile()

# 6. Run
result = app.invoke({"input": "world"})
print(result["output"])  # Hello! WORLD
```

### Example 2: Conditional Workflow

```python
from langgraph.graph import StateGraph, START, END
from typing import TypedDict

class State(TypedDict):
    question: str
    needs_search: bool
    answer: str

def analyze_question(state: State) -> dict:
    # Determine if we need to search
    question = state["question"].lower()
    needs_search = any(word in question for word in ["latest", "current", "today"])
    return {"needs_search": needs_search}

def search_web(state: State) -> dict:
    # Simulate web search
    return {"answer": "Here's the latest information..."}

def direct_answer(state: State) -> dict:
    # Answer from knowledge
    return {"answer": "Based on my knowledge..."}

# Router function
def route_question(state: State) -> str:
    if state.get("needs_search"):
        return "search"
    else:
        return "direct"

# Build graph
workflow = StateGraph(State)
workflow.add_node("analyze", analyze_question)
workflow.add_node("search", search_web)
workflow.add_node("direct", direct_answer)

workflow.add_edge(START, "analyze")

# Conditional edge after analyze
workflow.add_conditional_edges(
    "analyze",
    route_question,
    {
        "search": "search",
        "direct": "direct"
    }
)

workflow.add_edge("search", END)
workflow.add_edge("direct", END)

app = workflow.compile()

# Test
result = app.invoke({"question": "What is Python?"})
print(result["answer"])
```

### Example 3: Cyclic Workflow (with Loop)

```python
from langgraph.graph import StateGraph, START, END
from typing import TypedDict

class State(TypedDict):
    task: str
    attempts: int
    success: bool
    result: str

def try_task(state: State) -> dict:
    attempts = state.get("attempts", 0) + 1
    
    # Simulate task attempt
    success = attempts >= 3  # Succeed on 3rd try
    
    if success:
        return {
            "attempts": attempts,
            "success": True,
            "result": "Task completed!"
        }
    else:
        return {
            "attempts": attempts,
            "success": False,
            "result": f"Attempt {attempts} failed"
        }

def should_continue(state: State) -> str:
    if state.get("success"):
        return "end"
    elif state.get("attempts", 0) < 5:
        return "retry"
    else:
        return "end"

workflow = StateGraph(State)
workflow.add_node("try_task", try_task)

workflow.add_edge(START, "try_task")

workflow.add_conditional_edges(
    "try_task",
    should_continue,
    {
        "retry": "try_task",  # Loop back!
        "end": END
    }
)

app = workflow.compile()

result = app.invoke({"task": "Important task"})
print(f"Attempts: {result['attempts']}")
print(f"Result: {result['result']}")
```

---

## 🔥 Advanced Features

### 1. Human-in-the-Loop

Pause execution for human review:

```python
from langgraph.graph import StateGraph, START, END
from langgraph.checkpoint.memory import MemorySaver

class State(TypedDict):
    draft: str
    approved: bool

def create_draft(state: State) -> dict:
    return {"draft": "Draft content here..."}

def send_email(state: State) -> dict:
    return {"approved": True}

# Build graph with interrupt
workflow = StateGraph(State)
workflow.add_node("draft", create_draft)
workflow.add_node("send", send_email)

workflow.add_edge(START, "draft")
workflow.add_edge("draft", "send")
workflow.add_edge("send", END)

# Compile with memory and interrupt before send
memory = MemorySaver()
app = workflow.compile(
    checkpointer=memory,
    interrupt_before=["send"]  # Pause here!
)

# Run
config = {"configurable": {"thread_id": "1"}}
result = app.invoke({"draft": ""}, config)

# Human reviews draft...
# Continue if approved
final = app.invoke(None, config)
```

### 2. Streaming Output

See results in real-time:

```python
for chunk in app.stream({"input": "Hello"}):
    print(chunk)
```

### 3. Multi-Agent Collaboration

```python
class State(TypedDict):
    task: str
    research_result: str
    write_result: str
    review_result: str

def researcher(state: State) -> dict:
    # Agent 1: Research
    return {"research_result": "Research findings..."}

def writer(state: State) -> dict:
    # Agent 2: Write
    research = state["research_result"]
    return {"write_result": f"Article based on: {research}"}

def reviewer(state: State) -> dict:
    # Agent 3: Review
    article = state["write_result"]
    return {"review_result": f"Reviewed: {article}"}

workflow = StateGraph(State)
workflow.add_node("research", researcher)
workflow.add_node("write", writer)
workflow.add_node("review", reviewer)

workflow.add_edge(START, "research")
workflow.add_edge("research", "write")
workflow.add_edge("write", "review")
workflow.add_edge("review", END)

app = workflow.compile()
```

### 4. Tool Integration

```python
from langchain_core.tools import tool
from langgraph.prebuilt import ToolNode

@tool
def search_wikipedia(query: str) -> str:
    """Search Wikipedia for information."""
    # Your search logic
    return f"Results for {query}"

@tool
def calculate(expression: str) -> str:
    """Calculate mathematical expressions."""
    return str(eval(expression))

# Create tool node
tools = [search_wikipedia, calculate]
tool_node = ToolNode(tools)

# Add to graph
workflow.add_node("tools", tool_node)
```

---

## 🆚 LangGraph vs LangChain

| Feature | LangChain | LangGraph |
|---------|-----------|-----------|
| **Structure** | Linear chains | Cyclic graphs |
| **State** | Stateless | Stateful |
| **Conditionals** | Limited | Full support |
| **Loops** | No | Yes |
| **Human-in-Loop** | No | Yes |
| **Persistence** | No | Built-in |
| **Complexity** | Simple tasks | Complex workflows |
| **Use Case** | Quick prototypes | Production agents |

**When to use what:**
- **LangChain**: Simple question-answering, straightforward chains
- **LangGraph**: Complex agents, multi-step workflows, production systems

---

## 🎯 Real-World Use Cases

### 1. **Customer Support Agent**
```
START → Classify Query → Route to Department → Handle Query → ↑
  ↑                                                          |
  └────────────── If not resolved, loop back ───────────────┘
```

### 2. **Research Assistant**
```
START → Research Query → Search Web → Analyze Results → 
Summarize → Need More Info? → Yes: Loop back to Search
                            → No: Generate Report → END
```

### 3. **Code Review Agent**
```
START → Read Code → Run Tests → Pass? → No: Suggest Fixes → 
Apply Fixes → Loop back
                              → Yes: Approve → END
```

### 4. **Content Creation Pipeline**
```
START → Generate Outline → Write Draft → Review → 
Needs Revision? → Yes: Revise → Loop back
                → No: Publish → END
```

---

## 📦 Installation

```bash
# Install LangGraph
pip install langgraph

# With LangChain
pip install langchain langgraph

# With specific integrations
pip install langgraph langchain-openai langchain-community
```

---

## 🎓 Key Takeaways

1. **State is Everything**: Design your state schema carefully
2. **Nodes are Functions**: Keep them simple and focused
3. **Edges Control Flow**: Use conditional edges for decisions
4. **Compile Before Run**: Always compile your graph
5. **Use Checkpointers**: Add persistence for production
6. **Test Iteratively**: Build and test one node at a time

---

## 📚 Resources

- [Official Docs](https://langchain-ai.github.io/langgraph/)
- [GitHub Repository](https://github.com/langchain-ai/langgraph)
- [LangChain Academy Course](https://academy.langchain.com/)
- [Community Forum](https://community.langchain.com/)

---

**Ready to build your first LangGraph agent? Start with a simple linear workflow and gradually add complexity!** 🚀