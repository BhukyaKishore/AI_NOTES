
# Automated Video Content Factory using n8n (Open Source)

This project contains an n8n workflow that automatically generates short vertical videos from a text topic.
It uses **Free & Open Source** tools:
- **Groq (Llama 3)**: For script generation.
- **Hugging Face (Stable Diffusion XL)**: For image generation.
- **Google Translate (n8n node)**: For Text-to-Speech audio.
- **MoviePy (Python)**: For stitching audio and images into a video.

---

## 🚀 Setup Instructions

### 1. Prerequisites
- **n8n Installed**: [Install n8n](https://docs.n8n.io/hosting/installation/) (Desktop or npm).
- **Python 3**: Installed on the machine running n8n.
- **MoviePy**: Install the library for video editing:
  ```bash
  pip install moviepy
  ```
- **Allow Command Execution**:
  For n8n to run the Python script, you must enable the `Execute Command` node.
  Set this environment variable before starting n8n:
  ```bash
  export N8N_RUNNERS_ENABLED=all
  ```

### 2. API Keys Needed
You need to get these free API keys:

1.  **Groq API Key**: [Get it here](https://console.groq.com/keys)
2.  **Hugging Face Access Token**: [Get it here](https://huggingface.co/settings/tokens)

### 3. Import Workflow
1.  Open n8n.
2.  Create a new workflow.
3.  Click the "three dots" menu (top right) -> **Import from File**.
4.  Select `n8n_video_factory.json`.

### 4. Configure Credentials in n8n
- **Groq**: Create a `Header Auth` credential in n8n.
    -   Name: `Groq Auth`
    -   Header Name: `Authorization`
    -   Value: `Bearer YOUR_GROQ_API_KEY`
- **Hugging Face**: Create a `Header Auth` credential.
    -   Name: `Hugging Face Auth`
    -   Header Name: `Authorization`
    -   Value: `Bearer YOUR_HF_TOKEN`

### 5. Update Paths
- The workflow assumes files are saved to `/tmp/`.
- The `Execute Python Script` node points to `/Users/kishore/Documents/AI_NOTES/notes/stitch_video.py`.
- **Make sure to edit this path** in the n8n Execute Command node if your path is different!

---

## 🏃‍♂️ How to Run
1.  Click **Execute Workflow**.
2.  (Or set up a manual trigger/form input).
3.  The workflow will:
    -   Generate a script about "The Future of AI".
    -   Create an audio MP3.
    -   Generate a relevant Image.
    -   Run the Python script to merge them.
4.  Find your video at `/tmp/final_output.mp4`!
