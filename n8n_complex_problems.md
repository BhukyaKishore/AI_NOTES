
# 10 Complex Real-World n8n Workflows (Difficulty 9/10)

This document outlines 10 high-complexity, real-world problems solvable with n8n. These scenarios represent "9/10" difficulty because they involve:
- **State Management & Persistence**: Handling long-running processes or preserving state between runs.
- **Complex Logic & Branching**: Non-linear flows with sophisticated error handling and race condition management.
- **Advanced Data Processing**: Vector embeddings, graph construction, or media manipulation.
- **Human-in-the-loop (HITL)**: Asynchronous approval processes.
- **Why n8n**: Demonstrating where n8n shines over simple zapier-like automations.

---

## 1. Autonomous AI Sales Development Representative (SDR)
### Problem Statement
Sales teams spend hours manually researching leads, crafting personalized emails, and following up. A simple mail merge isn't enough; true personalization requires deep research.
### The Solution
An autonomous agent that monitors CRM lead intake, scrapes the lead's LinkedIn and company website, queries a Vector Database for relevant case studies, crafts a hyper-personalized email sequence, handles replies (booking a meeting or overcoming objections), and updates the CRM.
### Complexity Factors
- **Vector Memory**: Storing and retrieving context.
- **Recursive Logic**: Handling email threads and objections dynamically.
- **Tools**: Web scraping, LinkedIn API, CRM (HubSpot/Salesforce), Vector Store (Pinecone), LLM (OpenAI).

### Architecture
```mermaid
graph TD
    A[Trigger: New Lead in CRM] --> B{Enrichment Needed?}
    B -- Yes --> C[Scrape LinkedIn & Website]
    C --> D[Generate Lead Profile Summary]
    D --> E[Query Vector DB for Relevant Case Studies]
    E --> F[Generate Personalized Outreach Email]
    F --> G[Draft in CRM / Send via Gmail]
    G --> H[Wait for Reply Node]
    
    H -- No Reply (3 days) --> I[Generate Follow-up 1]
    I --> G
    
    H -- Reply Received --> J{Classify Intent}
    J -- "Not Interested" --> K[Update CRM: Closed Lost]
    J -- "Meeting Interest" --> L[Send Calendar Link]
    L --> M[Update CRM: Opportunity]
    J -- "Objection" --> N[Query Objection Handling KB]
    N --> O[Generate Counter-Response]
    O --> G
```

---

## 2. Enterprise RAG Knowledge Graph Generator
### Problem Statement
Companies have massive unstructured data (PDFs, Wikis, Slack logs). Simple RAG (Retrieval Augmented Generation) often fails to capture relationships between entities.
### The Solution
A pipeline that ingests messy documents, cleans text, extracts entities and relationships (Creating a Knowledge Graph), and indexes data into both a Vector Database (for semantic search) and a Graph Database (for relationship queries).
### Complexity Factors
- **Hybrid Storage**: Syncing Vector DB and Graph DB (Neo4j).
- **Heavy Processing**: Chunking, embedding, and entity extraction on large files.
- **Error Handling**: Managing failures in parsing specific file types without killing the batch.

### Architecture
```mermaid
graph TD
    A[Trigger: Daily Batch / New File Upload] --> B[Iterator: Process Files]
    B --> C[Extract Text (OCR/PDF Parser)]
    C --> D[LLM Agent: Clean & Normalize]
    D --> E{Parallel Processing}
    
    subgraph Vector Pipeline
    E --> F1[Chunk Text]
    F1 --> F2[Generate Embeddings]
    F2 --> F3[Upsert to Pinecone]
    end
    
    subgraph Graph Pipeline
    E --> G1[LLM: Extract Entities & Relations]
    G1 --> G2[Format Cypher Queries]
    G2 --> G3[Execute Neo4j Transaction]
    end
    
    F3 --> H[Aggregator]
    G3 --> H
    H --> I[Update Index Manifest]
```

---

## 3. Real-time DevOps Incident Auto-Remediation
### Problem Statement
On-call engineers get woken up for known issues that have standard fixes (e.g., "disk full", "service hung").
### The Solution
A "Level 1 AI Support Engineer" that listens to PagerDuty/Alertmanager. It analyzes the alert payload, ssh-es into the server (or uses K8s API) to gather logs, asks an LLM for a diagnosis + fix command, executes the fix (if confidence is high), and verifies resolution. If it fails, it escalates to a human.
### Complexity Factors
- **High Risk**: Executing commands on production infrastructure.
- **Security**: Handling SSH keys/secrets safely.
- **Conditional Logic**: Strict confidence thresholds before auto-execution.

### Architecture
```mermaid
graph TD
    A[Webhook: PagerDuty Alert] --> B[Extract Service & Host Info]
    B --> C[Fetch Last 100 Logs (Elastic/SSH)]
    C --> D[LLM: Analyze Root Cause & Suggest Fix]
    D --> E{Safe to Auto-Execute?}
    E -- No (Low Confidence) --> F[Post Analysis to Slack Incident Channel]
    F --> F1[Wait for Human Approval Button]
    
    E -- Yes --> G[Execute Remediation Command]
    F1 -- Approved --> G
    
    G --> H[Wait 60s]
    H --> I[Check Health Status]
    I --> J{Resolved?}
    J -- Yes --> K[Resolve PagerDuty Alert]
    J -- No --> L[Escalate to Level 2 (Page Human)]
```

---

## 4. Omnichannel E-commerce Fulfillment Orchestrator
### Problem Statement
Selling on Shopify, Amazon, and WooCommerce simultaneously leads to inventory sync issues and fragmented order management.
### The Solution
A central brain that receives orders from all channels, uses logic to route orders to the nearest warehouse (3PL) based on stock levels and geo-location, handles split shipments, and syncs tracking numbers back to the original sales channel.
### Complexity Factors
- **Race Conditions**: Two orders grabbing the last item from different channels.
- **Distributed State**: Keeping 3 platforms in sync.
- **API Limits**: Managing throttling across multiple services.

### Architecture
```mermaid
graph TD
    A[Trigger: New Order (Any Channel)] --> B[Standardize Order Format]
    B --> C[Check Global Inventory DB]
    C --> D{Stock Available?}
    D -- No --> E[Trigger Backorder Workflow]
    
    D -- Yes --> F[Calculate Distance to Warehouses]
    F --> G[Route to Nearest 3PL]
    G --> H[Send Fulfillment Request via API]
    H --> I[Mark Inventory Reserved]
    
    I --> J[Wait for Websocket/Webhook: Shipped]
    J --> K[Update Sales Channel (Shopify/Amz)]
    K --> L[Send Customer Tracking Email]
    L --> M[Sync Inventory Count to All Channels]
```

---

## 5. Automated Video Content Factory
### Problem Statement
Marketing teams need to repurpose blog posts into short-form videos (TikTok/Reels) but manual editing is slow.
### The Solution
An end-to-end pipeline: Input URL -> Scrape Content -> Summarize to Script -> Generate Voiceover (ElevenLabs) -> Generate Images (Midjourney/DALL-E) -> Composite Video (using JSON-to-Video API or FFmpeg node) -> Upload to Socials.
### Complexity Factors
- **Media Handling**: Processing binary files (audio/video).
- **Long-running Tasks**: Rendering video takes time (needs webhooks/polling).
- **Synchronization**: aligning audio timing with image duration.

### Architecture
```mermaid
graph TD
    A[Input: Blog URL] --> B[Scrape & Extract Content]
    B --> C[LLM: Generate Video Script & Image Prompts]
    C --> D{Parallel Generation}
    
    D --> E1[ElevenLabs: Text-to-Speech]
    D --> E2[Image Gen: Create Visual Assets]
    D --> E3[Generate Captions/Subtitles]
    
    E1 --> F[Upload Assets to Cloud Storage]
    E2 --> F
    
    F --> G[Call Video Rendering API (e.g., Creatomate)]
    G --> H[Wait for Render Webhook]
    H --> I[Binary File Download]
    I --> J[Upload to YouTube Shorts / TikTok]
```

---

## 6. Legal Contract Compliance Auditor (HITL)
### Problem Statement
Legal teams review hundreds of NDAs/Contracts manually to ensure they match company playbooks.
### The Solution
A workflow that triggers when a contract is uploaded (GDrive/DocuSign). It extracts text, uses an LLM to compare every clause against a "Standard Playbook" stored in a vector store. It highlights deviations, drafts a "redlined" version, and asks a human lawyer to approve the changes via Slack before emailing the counter-party.
### Complexity Factors
- **Accuracy**: Legal text requires precise "Retrieval" of rules.
- **Human-in-the-Loop**: Seamless handoff between AI analysis and human sign-off.
- **Document Formatting**: Preserving docx formatting while inserting comments.

### Architecture
```mermaid
graph TD
    A[Trigger: New Contract Uploaded] --> B[Convert to Text]
    B --> C[Split into Clauses]
    C --> D[Iterator: Analyze Each Clause]
    D --> E[Retrieve Standard Policy for Clause Type]
    E --> F[LLM: Compare & Flag Risks]
    F --> G[Accumulate Report]
    
    G --> H[Generate Redlined Document]
    H --> I[Send Slack Message with PDF Preview]
    I --> J{Lawyer Action}
    
    J -- Approve Changes --> K[Email Counter-party]
    J -- Edit Instructions --> L[Regenerate Document]
    L --> I
```

---

## 7. SaaS Churn Prediction & Win-back Engine
### Problem Statement
Waiting until a customer cancels is too late. You need to identify at-risk users based on behavior *before* they churn.
### The Solution
A data warehouse pipeline that aggregates: Login frequency (Postgres), Support Ticket Sentiment (Zendesk), and Payment Failures (Stripe). It runs a scoring model (Custom Python Node) to calculate "Health Score". If Score < 50, it triggers a tiered retention campaign (Email -> CEO personal outreach -> Discount offer).
### Complexity Factors
- **Data Aggregation**: Merging data from 3 disparate sources with different IDs.
- **Custom Logic**: Implementing the scoring algorithm in code.
- **State Tracking**: Ensuring you don't spam the user if their score fluctuates.

### Architecture
```mermaid
graph TD
    A[Trigger: Weekly Schedule] --> B[Fetch Active Users]
    B --> C[Iterator: For Each User]
    
    C --> D1[Get Login Count (Last 30d)]
    C --> D2[Get Open Tickets & Sentiment]
    C --> D3[Get Late Invoice Count]
    
    D1 & D2 & D3 --> E[Python Node: Calculate Health Score]
    
    E --> F{Score Category}
    F -- Healthy (>80) --> G[Pass]
    F -- At Risk (50-80) --> H[Send 'How can we help' Email]
    F -- Critical (<50) --> I[Create High Priority Ticket for CSM]
    F -- Churned (0) --> J[Trigger Offboarding Flow]
    
    I --> K[Wait 3 Days]
    K --> L{Did CSM contact?}
    L -- No --> M[Escalate to Sales Director]
```

---

## 8. Event-Driven Financial Portfolio Rebalancer
### Problem Statement
Managing a crypto/stock portfolio requires constant monitoring of ratios. Manual rebalancing is too slow for volatile markets.
### The Solution
A bot that watches market data feeds. When a specific asset class deviates by >5% from the target allocation, it calculates the precise buy/sell orders needed. It executes trades via Exchange APIs (Binance/Alpaca), verifying execution, and logging everything for tax purposes to a Google Sheet/Airtable.
### Complexity Factors
- **Precision**: Floating point math errors are unacceptable.
- **Transaction Safety**: Handling partial fills or API failures mid-rebalance.
- **Security**: Signing API requests with HMAC SHA256.

### Architecture
```mermaid
graph TD
    A[Trigger: Every 1 Hour] --> B[Fetch Current Portfolio Balances]
    B --> C[Fetch Current Market Prices]
    C --> D[Calculate Current Allocation %]
    D --> E[Compare vs Target Allocation]
    
    E --> F{Rebalance Needed? (|Diff| > 5%)}
    F -- No --> G[Log & End]
    
    F -- Yes --> H[Calculate Buy/Sell Quantities]
    H --> I[Iterator: Execute Trades]
    I --> J[Sign Request (HMAC)]
    J --> K[Call Exchange Order API]
    K --> L{Success?}
    L -- Partial Fill --> M[Wait & Retry Remainder]
    L -- Success --> N[Log Trade Details]
    
    N --> O[Send Summary Telegram Notification]
```

---

## 9. GDPR/CCPA Data Deletion Request Orchestrator
### Problem Statement
When a user asks to be "forgotten", you must delete their data from *every* SaaS tool you use (Salesforce, Intercom, Mixpanel, DBs). Doing this manually is prone to error and compliance fines.
### The Solution
A central command workflow that receives a deletion request (Email/Form), verifies the requester's identity (2FA/Email loop), breaks the request down into sub-tasks for each system, executes deletions in parallel, verifies success, and generates a legal audit trail.
### Complexity Factors
- **Fan-out / Fan-in**: Triggering 20+ downstream API calls and waiting for ALL to complete.
- **Error Aggregation**: If 1 out of 20 fails, the whole report needs to reflect partial success.
- **Idempotency**: Safe to run multiple times without breaking things.

### Architecture
```mermaid
graph TD
    A[Trigger: Deletion Request Form] --> B[Send Verification Email]
    B --> C[Wait for Verification Click]
    C --> D[Retrieve User ID Mapping (Email -> All System IDs)]
    
    D --> E{Parallel Fan-Out}
    E --> F1[Delete from Postgres]
    E --> F2[Delete from Salesforce]
    E --> F3[Delete from Intercom]
    E --> F4[Delete from Stripe (Anonymize)]
    
    F1 & F2 & F3 & F4 --> G[Error/Success Aggregator]
    
    G --> H{All Successful?}
    H -- Yes --> I[Generate Proof of Deletion PDF]
    H -- No --> J[Alert Privacy Officer (Manual Intervene)]
    
    I --> K[Email User Confirmation]
    K --> L[Archive Request in Compliance Vault]
```

---

## 10. Multi-Tenant Client Onboarding Portal
### Problem Statement
Onboarding a new B2B client involves creating a tenant in AWS, setting up a Stripe subscription, creating valid Auth0 credentials, and initializing a database schema.
### The Solution
A "One-Click Onboarding" workflow triggered by a salesperson in HubSpot. It orchestrates infrastructure provisioning (via Terraform Cloud webhooks or direct AWS calls), payment setup, and user identity, ensuring the environment is ready for the client immediately.
### Complexity Factors
- **Infrastructure as Code**: interacting with Terraform/Cloud APIs.
- **Rollback Logic**: If step 4 fails, you must undo steps 1-3 to avoid "zombie" resources.
- **Secrets Management**: Generating and safely transmitting credentials.

### Architecture
```mermaid
graph TD
    A[Trigger: HubSpot Deal Moves to 'Closed Won'] --> B[Input Validation]
    
    B --> C[Step 1: Create Stripe Customer & Subscription]
    C -- Success --> D[Step 2: Create Auth0 Organization]
    C -- Fail --> Z[End]
    
    D -- Success --> E[Step 3: Provision AWS Resources (Terraform Webhook)]
    D -- Fail --> R1[Rollback Stripe]
    
    E -- Success --> F[Step 4: Seed Database Tenant]
    E -- Fail --> R2[Rollback Auth0 & Stripe]
    
    F -- Success --> G[Step 5: Generate Admin Keys]
    F -- Fail --> R3[Rollback AWS, Auth0, Stripe]
    
    G --> H[Email Welcome Packet to Client]
    H --> I[Update HubSpot: 'Onboarded']
```
