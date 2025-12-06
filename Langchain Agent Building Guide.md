# LangChain AI Agents and Tools - Complete Guide

## Table of Contents
1. [Introduction to LangChain](#introduction)
2. [Setting Up Your Environment](#setup)
3. [Understanding LLMs and Chat Models](#llms)
4. [Building Your First Chain](#chains)
5. [Working with Tools](#tools)
6. [Creating AI Agents](#agents)
7. [Advanced Agent Patterns](#advanced)
8. [Practical Projects](#projects)

---

## 1. Introduction to LangChain {#introduction}

### What is LangChain?

LangChain is a framework for developing applications powered by language models. It enables developers to create context-aware applications that can reason and take actions.

### Key Concepts

- **Chains**: Sequences of calls to LLMs or other utilities
- **Agents**: Systems that use LLMs to decide which actions to take
- **Tools**: Functions that agents can use to interact with the world
- **Memory**: Systems to maintain conversation context
- **Retrieval**: Methods to fetch relevant information

### Why Use LangChain?

- Simplifies integration with various LLMs
- Provides reusable components
- Handles complex workflows
- Built-in memory management
- Easy tool integration

---

## 2. Setting Up Your Environment {#setup}

### Installation

```bash
# Install core LangChain
pip install langchain

# Install OpenAI integration
pip install langchain-openai

# Install other useful packages
pip install langchain-community
pip install langchain-core
```

### Basic Imports

```python
from langchain_openai import ChatOpenAI
from langchain.agents import create_openai_functions_agent, AgentExecutor
from langchain.tools import Tool
from langchain.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain.memory import ConversationBufferMemory
import os

# Set your API key
os.environ["OPENAI_API_KEY"] = "your-api-key-here"
```

---

## 3. Understanding LLMs and Chat Models {#llms}

### Initializing a Chat Model

```python
# Create a chat model instance
llm = ChatOpenAI(
    model="gpt-4",
    temperature=0.7,  # Controls randomness (0-1)
    max_tokens=500    # Maximum response length
)

# Simple invocation
response = llm.invoke("What is LangChain?")
print(response.content)
```

### Understanding Temperature

- **Temperature = 0**: Deterministic, focused responses
- **Temperature = 0.7**: Balanced creativity and consistency
- **Temperature = 1**: Maximum creativity and randomness

---

## 4. Building Your First Chain {#chains}

### Simple Sequential Chain

```python
from langchain.prompts import PromptTemplate
from langchain.chains import LLMChain

# Create a prompt template
prompt = PromptTemplate(
    input_variables=["topic"],
    template="Write a short poem about {topic}"
)

# Create a chain
chain = LLMChain(llm=llm, prompt=prompt)

# Run the chain
result = chain.invoke({"topic": "artificial intelligence"})
print(result["text"])
```

### LCEL (LangChain Expression Language)

Modern LangChain uses LCEL for more flexible chains:

```python
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate

# Create components
prompt = ChatPromptTemplate.from_template("Tell me a joke about {topic}")
output_parser = StrOutputParser()

# Chain them together using the pipe operator
chain = prompt | llm | output_parser

# Invoke
result = chain.invoke({"topic": "programming"})
print(result)
```

---

## 5. Working with Tools {#tools}

### What are Tools?

Tools are functions that agents can use to interact with external systems, databases, APIs, or perform calculations.

### Creating a Simple Tool

```python
from langchain.tools import Tool

# Define a function
def calculate_square(number: str) -> str:
    """Calculate the square of a number."""
    try:
        num = float(number)
        result = num ** 2
        return f"The square of {num} is {result}"
    except ValueError:
        return "Please provide a valid number"

# Wrap it as a Tool
square_tool = Tool(
    name="Calculator",
    func=calculate_square,
    description="Useful for calculating the square of a number. Input should be a number."
)
```

### Using the @tool Decorator

```python
from langchain.tools import tool

@tool
def search_wikipedia(query: str) -> str:
    """Search Wikipedia for information about a topic."""
    # Simplified example - in practice, use the Wikipedia API
    return f"Wikipedia results for: {query}"

@tool
def get_current_time() -> str:
    """Get the current time."""
    from datetime import datetime
    return datetime.now().strftime("%Y-%m-%d %H:%M:%S")
```

### Built-in Tools

```python
from langchain.tools import WikipediaQueryRun
from langchain_community.utilities import WikipediaAPIWrapper

# Wikipedia tool
wikipedia = WikipediaQueryRun(api_wrapper=WikipediaAPIWrapper())

# You can also use:
# - DuckDuckGoSearchRun for web search
# - PythonREPLTool for code execution
# - RequestsGetTool for HTTP requests
```

---

## 6. Creating AI Agents {#agents}

### What is an Agent?

An agent uses an LLM to determine which actions to take and in what order. Unlike chains, agents can make decisions dynamically.

### Agent Components

1. **LLM**: The reasoning engine
2. **Tools**: Available actions
3. **Prompt**: Instructions for the agent
4. **Memory**: Optional conversation history

### Building a Basic Agent

```python
from langchain.agents import create_openai_functions_agent, AgentExecutor
from langchain.prompts import ChatPromptTemplate, MessagesPlaceholder

# Define tools
tools = [square_tool, get_current_time]

# Create prompt
prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a helpful assistant."),
    ("human", "{input}"),
    MessagesPlaceholder(variable_name="agent_scratchpad"),
])

# Create agent
agent = create_openai_functions_agent(
    llm=llm,
    tools=tools,
    prompt=prompt
)

# Create executor
agent_executor = AgentExecutor(
    agent=agent,
    tools=tools,
    verbose=True  # Shows agent's thinking process
)

# Run the agent
result = agent_executor.invoke({
    "input": "What is the square of 7 and what time is it?"
})
print(result["output"])
```

### Agent with Memory

```python
from langchain.memory import ConversationBufferMemory

# Create memory
memory = ConversationBufferMemory(
    memory_key="chat_history",
    return_messages=True
)

# Updated prompt with memory
prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a helpful assistant."),
    MessagesPlaceholder(variable_name="chat_history"),
    ("human", "{input}"),
    MessagesPlaceholder(variable_name="agent_scratchpad"),
])

# Create agent with memory
agent = create_openai_functions_agent(llm=llm, tools=tools, prompt=prompt)
agent_executor = AgentExecutor(
    agent=agent,
    tools=tools,
    memory=memory,
    verbose=True
)

# Multi-turn conversation
agent_executor.invoke({"input": "My name is Alice"})
agent_executor.invoke({"input": "What is my name?"})  # Will remember
```

---

## 7. Advanced Agent Patterns {#advanced}

### ReAct Agent Pattern

ReAct (Reasoning + Acting) agents think step-by-step:

```python
from langchain.agents import create_react_agent

# ReAct prompt template
react_prompt = """Answer the following questions as best you can. You have access to the following tools:

{tools}

Use the following format:

Question: the input question you must answer
Thought: you should always think about what to do
Action: the action to take, should be one of [{tool_names}]
Action Input: the input to the action
Observation: the result of the action
... (this Thought/Action/Action Input/Observation can repeat N times)
Thought: I now know the final answer
Final Answer: the final answer to the original input question

Question: {input}
{agent_scratchpad}"""

from langchain.prompts import PromptTemplate
react_prompt_template = PromptTemplate.from_template(react_prompt)

agent = create_react_agent(llm=llm, tools=tools, prompt=react_prompt_template)
agent_executor = AgentExecutor(agent=agent, tools=tools, verbose=True)
```

### Custom Tool with Multiple Parameters

```python
from langchain.tools import StructuredTool
from pydantic import BaseModel, Field

class CalculatorInput(BaseModel):
    a: float = Field(description="First number")
    b: float = Field(description="Second number")
    operation: str = Field(description="Operation: add, subtract, multiply, divide")

def calculator(a: float, b: float, operation: str) -> str:
    """Perform basic arithmetic operations."""
    operations = {
        "add": a + b,
        "subtract": a - b,
        "multiply": a * b,
        "divide": a / b if b != 0 else "Cannot divide by zero"
    }
    result = operations.get(operation, "Invalid operation")
    return f"Result: {result}"

calculator_tool = StructuredTool.from_function(
    func=calculator,
    name="Calculator",
    description="Perform arithmetic operations on two numbers",
    args_schema=CalculatorInput
)
```

### Agent with API Integration

```python
import requests

@tool
def get_weather(city: str) -> str:
    """Get current weather for a city."""
    # Example using a weather API (you'd need an actual API key)
    api_key = "your-api-key"
    url = f"http://api.openweathermap.org/data/2.5/weather?q={city}&appid={api_key}"
    
    try:
        response = requests.get(url)
        data = response.json()
        temp = data["main"]["temp"] - 273.15  # Convert to Celsius
        description = data["weather"][0]["description"]
        return f"Weather in {city}: {description}, {temp:.1f}°C"
    except:
        return f"Could not fetch weather for {city}"
```

---

## 8. Practical Projects {#projects}

### Project 1: Research Assistant

```python
# Tools for research
@tool
def search_papers(query: str) -> str:
    """Search for academic papers on a topic."""
    return f"Found papers about: {query}"

@tool
def summarize_text(text: str) -> str:
    """Summarize a long text."""
    # In practice, use another LLM call
    return f"Summary: {text[:100]}..."

# Create research agent
research_tools = [search_papers, summarize_text, wikipedia]
research_agent = create_openai_functions_agent(llm=llm, tools=research_tools, prompt=prompt)
research_executor = AgentExecutor(agent=research_agent, tools=research_tools, verbose=True)

# Use it
research_executor.invoke({
    "input": "Research the latest developments in quantum computing"
})
```

### Project 2: Data Analysis Agent

```python
@tool
def analyze_csv(filename: str) -> str:
    """Analyze a CSV file and provide statistics."""
    import pandas as pd
    try:
        df = pd.read_csv(filename)
        return f"Rows: {len(df)}, Columns: {list(df.columns)}, Summary: {df.describe()}"
    except:
        return "Could not read file"

@tool
def create_plot(data_description: str) -> str:
    """Create a visualization based on data description."""
    return f"Created plot for: {data_description}"

data_tools = [analyze_csv, create_plot]
```

### Project 3: Customer Service Bot

```python
@tool
def check_order_status(order_id: str) -> str:
    """Check the status of an order."""
    # In practice, query your database
    return f"Order {order_id} is being processed"

@tool
def process_refund(order_id: str) -> str:
    """Process a refund for an order."""
    return f"Refund initiated for order {order_id}"

customer_service_prompt = ChatPromptTemplate.from_messages([
    ("system", """You are a helpful customer service agent. 
    Be polite and professional. Use tools to help customers with their orders.
    Always verify order IDs before processing refunds."""),
    MessagesPlaceholder(variable_name="chat_history"),
    ("human", "{input}"),
    MessagesPlaceholder(variable_name="agent_scratchpad"),
])

cs_tools = [check_order_status, process_refund]
```

---

## Best Practices

### 1. Tool Design
- Keep tools focused on single responsibilities
- Provide clear, descriptive names
- Write detailed docstrings (agents read these!)
- Handle errors gracefully

### 2. Prompt Engineering
- Be specific about the agent's role
- Provide examples when possible
- Set clear boundaries and guidelines
- Use system messages for context

### 3. Testing
- Test tools independently first
- Start with verbose=True to debug
- Monitor token usage
- Handle edge cases

### 4. Error Handling

```python
def safe_tool_wrapper(func):
    """Wrapper to handle tool errors gracefully."""
    def wrapper(*args, **kwargs):
        try:
            return func(*args, **kwargs)
        except Exception as e:
            return f"Error occurred: {str(e)}"
    return wrapper
```

### 5. Performance Optimization
- Cache frequently used results
- Use appropriate model sizes (GPT-3.5 vs GPT-4)
- Limit max iterations for agents
- Implement timeouts for external API calls

---

## Common Patterns and Tips

### Pattern 1: Multi-Step Workflow
```python
# Agent can chain multiple tools
"First search for information, then summarize it, then format as bullet points"
```

### Pattern 2: Conditional Logic
```python
# Agents can make decisions
"If the user asks about weather, use weather_tool, otherwise use search_tool"
```

### Pattern 3: Self-Correction
```python
# Agents can retry with different approaches
agent_executor = AgentExecutor(
    agent=agent,
    tools=tools,
    max_iterations=5,  # Limit attempts
    early_stopping_method="generate"  # Stop when answer is found
)
```

---

## Exercise Ideas for Students

1. **Basic**: Create a calculator agent with arithmetic operations
2. **Intermediate**: Build a file management agent (list, read, search files)
3. **Advanced**: Create a multi-agent system where different agents specialize in different tasks
4. **Challenge**: Build a code review agent that can read code, suggest improvements, and check documentation

---

## Resources for Further Learning

- **Official Documentation**: https://python.langchain.com/
- **LangChain GitHub**: https://github.com/langchain-ai/langchain
- **Community**: LangChain Discord and forums
- **Tutorials**: LangChain YouTube channel
- **API References**: https://api.python.langchain.com/

---

## Troubleshooting Common Issues

### Issue 1: Agent Not Using Tools
- Check tool descriptions are clear
- Verify tools are passed to AgentExecutor
- Ensure prompt includes agent_scratchpad

### Issue 2: Token Limit Exceeded
- Reduce max_tokens parameter
- Use conversation summarization
- Implement rolling window memory

### Issue 3: Slow Performance
- Use faster models for simple tasks
- Implement caching
- Reduce verbose output in production

---

## Conclusion

LangChain provides a powerful framework for building AI agents that can:
- Reason about problems
- Use tools to interact with the world
- Maintain context across conversations
- Adapt to new situations

Start simple, test thoroughly, and gradually add complexity as you master each concept. The key to successful agent development is clear tool definitions, well-structured prompts, and proper error handling.

Happy building! 🚀