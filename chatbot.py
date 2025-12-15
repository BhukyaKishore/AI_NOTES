
import importlib.metadata

# Fix for Python 3.9 compatibility issues with some packages
try:
    importlib.metadata.packages_distributions
except AttributeError:
    import importlib_metadata
    importlib.metadata.packages_distributions = importlib_metadata.packages_distributions

import os
import getpass
from dotenv import load_dotenv

# LangChain Imports
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_core.output_parsers import StrOutputParser
from langchain_community.chat_message_histories import ChatMessageHistory
from langchain_core.runnables.history import RunnableWithMessageHistory

# Load environment variables
load_dotenv()

# Ensure API Key is present
if "GOOGLE_API_KEY" not in os.environ:
    print("GOOGLE_API_KEY not found in environment.")
    os.environ["GOOGLE_API_KEY"] = getpass.getpass("Please enter your Google API Key: ")

# --- 1. Initialize Model ---
# Using the flash model as it's fast and effective for chat
llm = ChatGoogleGenerativeAI(model="gemini-2.5-flash", temperature=0.7)

# --- 2. Define Components ---

# A simple system prompt to give the bot personality
prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a helpful and friendly AI assistant. You remember details from the conversation."),
    MessagesPlaceholder(variable_name="history"),
    ("human", "{question}"),
])

chain = prompt | llm | StrOutputParser()

# --- 3. Setup Memory ---

# For this simple script, we'll use a global store for a single session.
# In a real app, you'd manage multiple session_ids.
store = {}

def get_session_history(session_id: str):
    if session_id not in store:
        store[session_id] = ChatMessageHistory()
    return store[session_id]

with_message_history = RunnableWithMessageHistory(
    chain,
    get_session_history,
    input_messages_LangGraph="question",
    history_messages_key="history",
)

# --- 4. Main Chat Loop ---

def main():
    print("🤖 Gemini Chatbot initialized. Type 'exit' or 'quit' to stop.")
    print("------------------------------------------------------------")
    
    # We use a static session_id for this local interactive session
    config = {"configurable": {"session_id": "cli_session"}}

    while True:
        user_input = input("\nYou: ")
        if user_input.lower() in ["exit", "quit"]:
            print("Goodbye! 👋")
            break
            
        if not user_input.strip():
            continue

        print("Bot: ", end="", flush=True)
        
        # Stream the response
        try:
            for chunk in with_message_history.stream(
                {"question": user_input},
                config=config
            ):
                print(chunk, end="", flush=True)
            print() # Newline at the end
        except Exception as e:
            print(f"\n[Error]: {e}")

if __name__ == "__main__":
    main()
