# Self-Adapting Mechanism in Agentic AI with User Feedback

This document outlines a design for an Agentic AI system that learns and adapts based on user feedback. It is designed to handle multiple users, utilizing unique profiles to tailor the experience (e.g., increasing solution quality after negative feedback).

## 1. System Architecture

To support self-adaptation, we need a robust state management system that persists user preferences and historical performance data.

### 1.1 Core Components
1.  **User Profile Store**: A database (Redis/Postgres) storing dynamic user attributes (e.g., `satisfaction_rate`, `preferred_verbosity`, `quality_tier`).
2.  **Orchestrator (The Brain)**: A routing agent (like a LangGraph router) that decides *how* to process a request based on the user's current profile.
3.  **Feedback Handler**: A dedicated endpoint/node to ingest user signals (Thumbs Up/Down, 1-5 Stars, Text) and update the profile.
4.  **Adaptation Logic**: The set of rules that translate profile changes into runtime parameters (e.g., "If satisfaction drops below 3.0, enable 'Active Reflection'").

---

## 2. Adaptation Strategies

We define a **"Quality Tier"** system as the primary adaptation lever.

| Tier | Name | Description | Cost | Latency |
| :--- | :--- | :--- | :--- | :--- |
| **0** | **Speed** | Direct LLM call, no tools, minimal context. | $ | Low |
| **1** | **Standard** | RAG enabled, single search step. | $$ | Medium |
| **2** | **High Quality** | Multi-hop search, Re-ranking enabled. | $$$ | High |
| **3** | **Deep Thought** | "Plan-and-Solve" pattern, Self-Reflection loops, Peer Review agent. | $$$$ | Very High |

**The Mechanism:**
*   **Default**: Start new users at **Tier 1 (Standard)**.
*   **Negative Feedback**: Increment Tier (move towards High Quality/Deep Thought) to better ensure correctness.
*   **Positive Feedback (Consistently)**: Optionally decrement Tier (move towards Speed) to save costs/time, or maintain current if the user pays for premium.

---

## 3. Workflow Diagram

The following Mermaid diagram illustrates the lifecycle of a request and the feedback loop.

```mermaid
flowchart TD
    User([User Request]) --> Router{Check User Profile}
    
    %% Semantic Routing based on Profile Quality Score
    Router -- "Quality Score < 50" --> FastPath[Lightweight Agent]
    Router -- "Quality Score 50-80" --> StandardPath[Standard RAG Agent]
    Router -- "Quality Score > 80" --> DeepPath[Reflective Agent]
    
    FastPath --> Response
    StandardPath --> Response
    DeepPath --> Response
    
    Response([Generate Response]) --> Display[Display to User]
    
    Display --> Feedback{User Feedback?}
    
    Feedback -- "Negative (👎)" --> AdjustProfile_Neg[Update Profile: Increase Quality Score]
    Feedback -- "Positive (👍)" --> AdjustProfile_Pos[Update Profile: Maintain/Optimize]
    
    AdjustProfile_Neg --> DB[(User Profile DB)]
    AdjustProfile_Pos --> DB
    
    DB -.-> Router
    
    style DeepPath fill:#f9f,stroke:#333
    style AdjustProfile_Neg fill:#ff9999,stroke:#333
```

---

## 4. Pseudo-Code Implementation

This implementation plan uses a Pythonic structure similar to **LangGraph** or **LangChain** concepts.

### 4.1 Data Models

```python
from dataclasses import dataclass, field
from typing import List, Optional
from enum import Enum

class QualityTier(Enum):
    SPEED = 0
    STANDARD = 1
    HIGH_QUALITY = 2
    DEEP_THOUGHT = 3

@dataclass
class UserProfile:
    user_id: str
    current_tier: QualityTier = QualityTier.STANDARD
    consecutive_negative_feedback: int = 0
    satisfaction_score: float = 0.5  # 0.0 to 1.0
    history: List[dict] = field(default_factory=list)

    def adapt_to_feedback(self, satisfied: bool):
        """
        Self-adjusting logic.
        """
        if not satisfied:
            self.consecutive_negative_feedback += 1
            # If user is unhappy, escalate quality
            if self.consecutive_negative_feedback >= 1:
                 self.increase_tier()
        else:
            self.consecutive_negative_feedback = 0
            # Optional: If consistently happy, maybe optimize for speed?
            # self.optimize_tier()
    
    def increase_tier(self):
        """Moves the user to a more expensive, higher quality workflow."""
        if self.current_tier == QualityTier.SPEED:
            self.current_tier = QualityTier.STANDARD
        elif self.current_tier == QualityTier.STANDARD:
            self.current_tier = QualityTier.HIGH_QUALITY
        elif self.current_tier == QualityTier.HIGH_QUALITY:
            self.current_tier = QualityTier.DEEP_THOUGHT
```

### 4.2 The Orchestrator (LangGraph Style)

This "Super Graph" routes user queries based on their persisted profile state.

```python
class AdaptiveAgentGraph:
    def __init__(self, db_client):
        self.db = db_client

    async def route_request(self, state: dict):
        user_id = state["user_id"]
        profile = self.db.get_profile(user_id)
        
        # Injection of runtime parameters based on profile
        state["tier"] = profile.current_tier
        
        print(f"Routing User {user_id} via Tier: {profile.current_tier.name}")
        
        if profile.current_tier == QualityTier.SPEED:
            return "node_fast_llm"
        elif profile.current_tier == QualityTier.DEEP_THOUGHT:
            return "node_reflective_agent"
        else:
            return "node_standard_rag"

    async def handle_feedback(self, user_id: str, feedback_score: int):
        """
        Called when user clicks "Thumbs Up/Down" in the UI.
        feedback_score: 1 (Positive) or 0 (Negative)
        """
        profile = self.db.get_profile(user_id)
        
        is_satisfied = feedback_score == 1
        profile.adapt_to_feedback(satisfied=is_satisfied)
        
        self.db.save_profile(profile)
        
        action = "Increased Quality" if not is_satisfied else "Maintained State"
        return f"Feedback recorded. System adapted: {action}"

# --- Node Implementation Examples ---

async def node_fast_llm(state):
    # Direct call, temperature 0
    return llm.invoke(state["messages"])

async def node_standard_rag(state):
    # Retrieve documents, then answer
    docs = retriever.get(state["messages"][-1].content)
    return rag_chain.invoke(docs, state["messages"])

async def node_reflective_agent(state):
    # 1. Draft Answer
    draft = await node_standard_rag(state)
    
    # 2. Reflect / Critique
    critique = reflection_llm.invoke(f"Critique this answer: {draft}")
    
    # 3. Refine
    final = refinement_llm.invoke(f"Fix answer based on {critique}")
    return final
```

---

## 5. Detailed Scenarios

### Scenario A: The Frustrated Researcher
*   **User Context**: User `Alice` is asking complex physics questions.
*   **Initial State**: `QualityTier.STANDARD`.
*   **Action**: Alice asks about "Quantum Entanglement". The Standard RAG retrieves generic Wikipedia summaries.
*   **Feedback**: Alice clicks **Thumbs Down** (Comment: "Too superficial").
*   **Adaptation**:
    *   `adapt_to_feedback(False)` is called.
    *   `consecutive_negative_feedback` becomes 1.
    *   `current_tier` escalates to `QualityTier.HIGH_QUALITY`.
*   **Next Interaction**: Alice asks, "Explain the EPR paradox math".
*   **Result**: The system sees `HIGH_QUALITY`. It uses a Re-ranking retriever to find academic papers and uses a larger context window. Alice is satisfied.

### Scenario B: The Quick Fact-Checker
*   **User Context**: User `Bob` wants quick capital city names.
*   **Initial State**: `QualityTier.STANDARD`.
*   **Action**: Bob asks "Capital of France?". Agent takes 3 seconds to search vector DB.
*   **Feedback**: Bob enters generic positive feedback over time, but explicitly sets a preference for "Speed" in settings (Manual Override).
*   **Adaptation**: Profile updates to `QualityTier.SPEED`.
*   **Next Interaction**: Bob asks "Capital of Spain?". System skips RAG, answers "Madrid" instantly via internal knowledge.

## 6. Future Enhancements

1.  **Topic-Specific Adaptation**: Instead of a global Quality Tier, have tiers per topic (e.g., High Quality for `Coding`, Speed for `ChitChat`).
2.  **Proactive Suggestion**: If the agent detects high uncertainty, it can auto-upgrade the tier for that specific turn without waiting for feedback.
3.  **A/B Testing**: The system can randomly assign strategies to similar users to learn which strategy yields the best global satisfaction.
