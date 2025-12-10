# Creating an AI Agent with Google Gemini and LangChain

This guide will walk you through setting up a Google Gemini API key and creating an AI agent using LangChain.

## Prerequisites

- Python 3.8 or higher
- pip (Python package installer)
- A Google account

## Step 1: Get Your Gemini API Key

1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click on "Get API Key" or "Create API Key"
4. Copy your API key and store it securely
5. **Important**: Never share your API key or commit it to version control

## Step 2: Set Up Your Environment

### Create a project directory
```bash
mkdir gemini-langchain-agent
cd gemini-langchain-agent
```

### Create a virtual environment (recommended)
```bash
python -m venv venv

# On Windows
venv\Scripts\activate

# On macOS/Linux
source venv/bin/activate
```

### Install required packages
```bash
pip install langchain langchain-google-genai python-dotenv
```

## Step 3: Configure Your API Key

Create a `.env` file in your project directory:

```bash
GOOGLE_API_KEY=your_api_key_here
```

**Remember to add `.env` to your `.gitignore` file!**

## Step 4: Create Your AI Agent

Create a file named `gemini_agent.py`:

```python
import os
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain.agents import AgentExecutor, create_react_agent
from langchain.tools import Tool
from langchain import hub

# Load environment variables
load_dotenv()

# Initialize the Gemini model
llm = ChatGoogleGenerativeAI(
    model="gemini-1.5-pro",
    google_api_key=os.getenv("GOOGLE_API_KEY"),
    temperature=0.7
)

# Define some example tools for your agent
def search_tool(query: str) -> str:
    """A simple search tool (placeholder - integrate with real search API)"""
    return f"Search results for: {query}"

def calculator_tool(expression: str) -> str:
    """A simple calculator tool"""
    try:
        result = eval(expression)
        return f"The result is: {result}"
    except Exception as e:
        return f"Error calculating: {str(e)}"

# Create tool objects
tools = [
    Tool(
        name="Search",
        func=search_tool,
        description="Useful for searching information on the internet"
    ),
    Tool(
        name="Calculator",
        func=calculator_tool,
        description="Useful for performing mathematical calculations. Input should be a mathematical expression."
    )
]

# Get the ReAct prompt template
prompt = hub.pull("hwchase17/react")

# Create the agent
agent = create_react_agent(llm, tools, prompt)

# Create an agent executor
agent_executor = AgentExecutor(
    agent=agent,
    tools=tools,
    verbose=True,
    handle_parsing_errors=True
)

# Run the agent
if __name__ == "__main__":
    print("Gemini AI Agent initialized!")
    print("=" * 50)
    
    # Example query
    query = "What is 25 * 47?"
    print(f"\nQuery: {query}")
    print("-" * 50)
    
    result = agent_executor.invoke({"input": query})
    print("\nFinal Answer:")
    print(result["output"])
```

## Step 5: Create a Simple Conversational Agent

For a simpler conversational agent without tools, create `simple_agent.py`:

```python
import os
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain.schema import HumanMessage, SystemMessage

# Load environment variables
load_dotenv()

# Initialize the Gemini model
llm = ChatGoogleGenerativeAI(
    model="gemini-1.5-pro",
    google_api_key=os.getenv("GOOGLE_API_KEY"),
    temperature=0.7
)

def chat():
    """Simple chat loop"""
    print("Gemini Chatbot (type 'exit' to quit)")
    print("=" * 50)
    
    messages = [
        SystemMessage(content="You are a helpful AI assistant.")
    ]
    
    while True:
        user_input = input("\nYou: ")
        if user_input.lower() == 'exit':
            print("Goodbye!")
            break
        
        messages.append(HumanMessage(content=user_input))
        response = llm.invoke(messages)
        messages.append(response)
        
        print(f"\nAssistant: {response.content}")

if __name__ == "__main__":
    chat()
```

## Step 6: Run Your Agent

```bash
# Run the agent with tools
python gemini_agent.py

# Or run the simple chatbot
python simple_agent.py
```

## Available Gemini Models

- `gemini-1.5-pro` - Most capable model
- `gemini-1.5-flash` - Faster, more efficient model
- `gemini-1.0-pro` - Earlier version

## Advanced Features

### Adding Memory to Your Agent

```python
from langchain.memory import ConversationBufferMemory

memory = ConversationBufferMemory(memory_key="chat_history")

agent_executor = AgentExecutor(
    agent=agent,
    tools=tools,
    memory=memory,
    verbose=True
)
```

### Creating Custom Tools

```python
from langchain.tools import tool

@tool
def get_weather(location: str) -> str:
    """Get the weather for a specific location"""
    # Integrate with a weather API
    return f"Weather data for {location}"
```

## Troubleshooting

### API Key Issues
- Ensure your API key is valid and active
- Check that the `.env` file is in the same directory
- Verify the API key has no extra spaces

### Module Not Found
```bash
pip install --upgrade langchain langchain-google-genai
```

### Rate Limits
- Gemini API has rate limits depending on your tier
- Implement retry logic with exponential backoff if needed

## Best Practices

1. **Never hardcode API keys** - Always use environment variables
2. **Monitor usage** - Track your API usage in Google AI Studio
3. **Handle errors gracefully** - Implement try-catch blocks
4. **Set appropriate temperature** - Lower (0-0.3) for factual tasks, higher (0.7-1.0) for creative tasks
5. **Use streaming** - For better UX with long responses

## Resources

- [LangChain Documentation](https://python.langchain.com/)
- [Google Gemini API Documentation](https://ai.google.dev/docs)
- [LangChain Google GenAI Integration](https://python.langchain.com/docs/integrations/chat/google_generative_ai)

**Note**: This is a basic implementation. For production use, consider adding proper error handling, logging, monitoring, and security measures.