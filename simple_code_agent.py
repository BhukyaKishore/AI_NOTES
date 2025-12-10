import importlib.metadata
try:
    importlib.metadata.packages_distributions
except AttributeError:
    import importlib_metadata
    importlib.metadata.packages_distributions = importlib_metadata.packages_distributions

import os
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.tools import tool
from langchain_core.messages import HumanMessage, SystemMessage
from langchain.agents import create_tool_calling_agent, AgentExecutor
from langchain_core.prompts import ChatPromptTemplate

# Load environment variables
load_dotenv()

# --- 1. Define Tools ---

@tool
def write_code(filename: str, code: str) -> str:
    """
    Writes the given code to a file with the specified filename.
    
    Args:
        filename: The name of the file to write to (e.g., 'hello.py').
        code: The code content to write into the file.
        
    Returns:
        A success message indicating the file was created.
    """
    try:
        with open(filename, "w") as f:
            f.write(code)
        return f"Successfully wrote code to {filename}"
    except Exception as e:
        return f"Error writing file: {e}"

tools = [write_code]

# --- 2. Initialize Model ---

# Initialize Gemini with tools
llm = ChatGoogleGenerativeAI(model="gemini-2.5-flash", temperature=0)

# --- 3. Define Prompt ---

# We can load the specific prompt structure from your markdown file or define it here.
# For simplicity and effectiveness, we'll use a structured chat prompt.

system_prompt = """You are an expert code generation agent. 
Your goal is to help the user writing working code.

You have access to a tool `write_code(filename, code)` which you should use to save the generated code to a file.

Process:
1. Understand the user's request.
2. Plan the code structure.
3. Generate the code and use `write_code` to save it.
4. Confirm to the user that the file has been created.
"""

prompt = ChatPromptTemplate.from_messages([
    ("system", system_prompt),
    ("placeholder", "{chat_history}"),
    ("human", "{input}"),
    ("placeholder", "{agent_scratchpad}"),
])

# --- 4. Create Agent ---

agent = create_tool_calling_agent(llm, tools, prompt)
agent_executor = AgentExecutor(agent=agent, tools=tools, verbose=True)

# --- 5. Run Loop ---

def main():
    print("🤖 Simple Code Agent initialized. Type 'exit' to quit.")
    print("-----------------------------------------------------")
    
    while True:
        user_input = input("You: ")
        if user_input.lower() in ["exit", "quit"]:
            print("Exiting...")
            break
            
        try:
            response = agent_executor.invoke({"input": user_input})
            print(f"Agent: {response['output']}")
        except Exception as e:
            print(f"An error occurred: {e}")

if __name__ == "__main__":
    main()
