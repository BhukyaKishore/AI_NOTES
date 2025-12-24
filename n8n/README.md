# MHK Tech - Professional LinkedIn Content Engine

A sophisticated n8n workflow designed to automate high-impact LinkedIn content creation for MHK Tech Inc. This system leverages multi-agent AI architecture to research, write, and design professional content targeting CTOs and Enterprise Founders.

## 🌟 Project Overview

This workflow acts as a "Virtual Content Team", automating the entire lifecycle of a LinkedIn post:
1.  **Ideation**: Selects strategic topics based on pillars (AI, Cloud, Modernization).
2.  **Creation**: Writes professional, thought-leadership style copy.
3.  **Design**: Generates high-end editorial illustrations.
4.  **Production**: Formats everything into a Google Doc and organizes it in Drive.

## 🧠 Workflow Node Breakdown

Here is a detailed explanation of every component in the system:

### 1. Triggers (Input Layer)
*   **Chat Input**: Allows you to manually trigger the workflow by typing a topic directly into the n8n chat window. Perfect for "I need a post about X right now" moments.
*   **Weekly Schedule1**: The autopilot. Runs once a week (default: Fridays) to kick off the content cycle automatically without human intervention.

### 2. Logic & Control
*   **Standardize Input**: A Code node that acts as a "Traffic Controller". It takes input from either the Chat or the Schedule/Agent and formats it into a standard JSON object (`{ title, angle, source }`) so the rest of the workflow doesn't care where the request came from.

### 3. Agent 1: The Strategist
*   **Topic Strategist Agent1**: A LangChain agent acting as "Chief Content Strategist".
    *   *Role*: It doesn't just write; it *thinks*. It evaluates the 3 content pillars (AI Agents, Cloud, Legacy Mod) and picks the most timely one.
*   **OpenAI GPT-4o1**: The brain powering the Strategist.
*   **Topic Parser1**: Ensures the Strategist outputs a clean JSON (Title + Angle + Rationale), preventing format errors.

### 4. Agent 2: The Writer
*   **Pro Copywriter1**: A LangChain agent acting as "Global-Class Ghostwriter".
    *   *Role*: Takes the topic and writes the actual post. It uses a specific persona (No fluff, high value, short paragraphs) and includes strategic hashtags (`#MHKTech`).
*   **OpenAI GPT-4o (Writer)1**: The brain powering the Writer.
*   **Content Parser1**: Ensures the Writer outputs a clean JSON containing the `Hook`, `Body`, `CTA`, and `Hashtags`.

### 5. Agent 3: The Designer
*   **Visual Director1**: A LangChain agent acting as "Creative Director".
    *   *Role*: It reads the post content and writes a *description* for an image. It handles the "Art Direction" (e.g., "Isometric 3D, Professional Blue palette").
*   **OpenAI GPT-4o (Visual)1**: The brain powering the Designer.
*   **Visual Parser1**: Ensures the Designer outputs a strict JSON with the `image_prompt`.

### 6. Production (Generation & Storage)
*   **Generate Image**: Uses the expensive **DALL-E 3** model to turn the Visual Director's text prompt into a 1024x1024 high-resolution image.
*   **Upload Image to Drive1**: Saves the generated PNG to a specific Google Drive folder.
*   **Format Text Content1**: Prepares the written content strings (Title, Body, Hashtags) for file creation.
*   **Create Text File1**: Converts the text data into a binary file format.
*   **Create Google Doc**: Uploads the binary file to Google Drive as an editable Google Doc, ready for final review and formatting.

## 🛠️ Setup Instructions

1.  **OpenAI Connection**: Ensure your `OpenAi account 2` credential has access to GPT-4o and DALL-E 3 models.
2.  **Google Drive Connection**: Ensure your `Google Drive account` credential is authenticated.
3.  **Folder ID**: The workflow uses a specific Folder ID (`1nwDiE3yb...`). If you change your Drive structure, update this ID in the `Upload Image` and `Create Google Doc` nodes.

## 🚀 How to Run

*   **Manual**: Click "Chat" in n8n and type a topic.
*   **Auto**: Enable the workflow and wait for the weekly schedule.

---
*Created for MHK Tech Inc.*
