# MHK Tech Content Engine
## Automated LinkedIn Strategy & Production System

---

# 🎯 The Goal

**Problem**: Consistent, high-quality thought leadership on LinkedIn is time-consuming and hard to scale.

**Solution**: An AI-powered "Virtual Content Team" that autonomously:
1.  Researches Enterprise Tech trends.
2.  Writes professional, hooked-based copy.
3.  Designs editorial-grade visuals.
4.  Delivers ready-to-post assets.

---

# 🏗️ Architecture Overview

The system runs on **n8n** and orchestrates **3 Specialized AI Agents**:

1.  **The Strategist** 🧠
    *   *Role*: Content Director
    *   *Task*: Analyzes pillars (AI, Cloud, Legacy Mod) to pick the "Topic of the Week".
    *   *Brain*: GPT-4o

2.  **The Writer** ✍️
    *   *Role*: Senior Ghostwriter
    *   *Task*: Crafts the post with hooks, formatting, and CTAs.
    *   *Brain*: GPT-4o (Persona-tuned)

3.  **The Designer** 🎨
    *   *Role*: Creative Director
    *   *Task*: Directs the visual style and generates prompts for DALL-E 3.

---

# ⚡ Key Features

*   **Multi-Trigger**: Launch via Chat (Manual) or Weekly Schedule (Auto).
*   **Brand Safety**: Custom personas ensure no "AI fluff" or generic jargon.
*   **Visual Excellence**: Uses DALL-E 3 for high-res (1024px) editorial illustrations, not generic stock photos.
*   **Google Ecosystem**: Deep integration with Drive and Docs for seamless delivery.

---

# 🔄 The Workflow Process

1.  **Trigger**: `Friday 2:00 PM` OR `User Chat Input`.
2.  **Input Normalization**: Code node standardizes the request.
3.  **Drafting**: Agents 1 & 2 research and write the copy.
4.  **Visuals**: Agent 3 & DALL-E generate the image.
5.  **Delivery**: 
    *   `content.docx` created in Google Drive.
    *   `image.png` uploaded to the same folder.

---

# 🚀 Ready for Scale

This architecture is built to expand. Future capabilities can include:
*   **Instagram Reel Scripts**
*   **Newsletter Generation**
*   **Slack Notifications** for approvals
*   **Performance Analytics** feedback loop

---

# Thank You
**MHK Tech Inc.**
*Innovation through Automation*
