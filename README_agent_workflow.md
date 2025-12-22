# n8n Personal Assistant Agent (LangChain + Telegram)

This folder contains a more advanced, **LangChain-powered** n8n workflow (`personal_assistant_agent_workflow.json`) that acts as a true conversational AI agents.

## Why this is better?
Unlike the previous workflow which used hardcoded rules (Switch node), this workflow uses an **AI Agent node**. 
*   It can understand context.
*   It can **choose** which tool to use (Calendar, Tasks, etc.) dynamically.
*   It can have a conversation (Memory).

## Features
1.  **Chat with your Assistant**: "Hey, how are you?", "What can you do?"
2.  **Schedule Events**: "Book a meeting with VS Code Team tomorrow at 10 AM." (Uses Google Calendar Tool)
3.  **Manage Tasks**: "Remind me to submit the report by Friday." (Uses Google Tasks Tool)
4.  **Context Aware**: It remembers the last few messages in the conversation.

## Setup Instructions

### 1. Import
Import `personal_assistant_agent_workflow.json` into n8n.

### 2. Configure Credentials
You used the following IDs in the JSON (auto-mapped if they match):
*   Telegram: `XaP1vTrmM5U2Uhhr`
*   OpenAI: `KJsG8Q0CHSZYt2qa`
*   Google Tasks: `rxRB14ql2MoGw7EU`
*   Google Calendar: `3M5LN69pJSUqdg7c`

**Important**: Ensure these credentials exist in your n8n instance or open each node to select your correct credentials.

### 3. Usage
*   Start the workflow.
*   Send a message to your Telegram Bot.
*   The Agent will "think", call the necessary tools (Calendar/Tasks), and reply.
