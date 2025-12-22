# n8n Personal Assistant Workflow (Telegram)
![n8n](https://n8n.io/favicon-32x32.png)

This folder contains an n8n workflow JSON file (`personal_assistant_workflow.json`) that implements a **Telegram-based** personal assistant.

## Features

1.  **Morning Briefing (8:00 AM)**
    *   Checks the weather.
    *   Retrieves today's Calendar events.
    *   Retrieves pending Google Tasks.
    *   Sends a summarized morning briefing to your Telegram.

2.  **Evening Summary (6:00 PM)**
    *   Checks completed tasks.
    *   Reads recent unread emails.
    *   Sends an End-of-Day (EOD) report to your Manager (or yourself) on Telegram.

3.  **Ad-hoc Assistant (Telegram Bot)**
    *   You can send messages like:
        *   "Remind me to buy milk tomorrow at 5pm" (Creates Task)
        *   "Schedule a meeting with John on Friday at 2pm" (Creates Calendar Event)
        *   "What do I have today?" (Queries schedule)
    *   The AI Agent analyzes your intent and executes the action.

## Prerequisites

To run this workflow, you need:

1.  **n8n Instance**: Either [n8n Cloud](https://n8n.io/cloud/) or [Self-Hosted](https://docs.n8n.io/hosting/).
2.  **API Credentials** (You will need to set these up in n8n):
    *   **Telegram API**: You need a Bot Token (from [@BotFather](https://t.me/BotFather)).
    *   **Google OAuth2**: For Calendar, Tasks, and Gmail scopes.
    *   **OpenAI API**: For the intelligence.
    *   **OpenWeatherMap API**: For weather data.

## Setup Instructions

### 1. Import Workflow

1.  Open your n8n dashboard.
2.  Click **"Add Workflow"** -> **"Import from..."**.
3.  Select the `personal_assistant_workflow.json` file.
4.  The workflow diagram will appear.

### 2. Configure Credentials

Double-click on the nodes that have a red warning icon to set up credentials:

*   **Telegram Trigger & Send Nodes**: Create a new Credential using your Bot Token.
*   **Google Nodes (Calendar, Tasks, Gmail)**: Create a new Credential using your Google Cloud Client ID/Secret. Ensure you enable the respective APIs in Google Cloud Console.
*   **OpenAI Node**: Enter your OpenAI API Key.
*   **OpenWeatherMap Node**: Enter your API Key.

### 3. Update Parameters

*   **Morning Trigger**: Default is 8:00 AM. Change if desired.
*   **Evening Trigger**: Default is 6:00 PM. Change if desired.
*   **Get Weather**: Change `City Name` to your location.
*   **Send Telegram Nodes**: Update the `Chat ID` field to your Chat ID (and your Manager's Chat ID for the EOD report).
    *   *Tip*: You can get your Chat ID by messaging [@userinfobot](https://t.me/userinfobot).

### 4. Activate

*   Toggle the **Active** switch to `True` in the top right corner.
*   Test it by sending a message to your Telegram Bot.

## Troubleshooting

*   **Google Permissions**: If you get 403 errors, make sure you added the "Scopes" in the n8n credential configuration (e.g., `https://www.googleapis.com/auth/calendar`, `https://www.googleapis.com/auth/tasks`).
*   **Telegram Webhook**: The Telegram Trigger uses webhooks. Ensure your n8n instance is accessible from the internet (e.g., via Tunnel or Public IP) so Telegram can send updates.

## Customization

The workflow uses OpenAI `gpt-4` for high-quality intent understanding. You can switch to `gpt-3.5-turbo` for lower costs in the OpenAI node parameters.
