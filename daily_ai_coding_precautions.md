# Daily AI Coding Precautions: A Developer's Essential Guide

**Quick Reference for Developers Working with AI Tools**

---

## 🚀 Quick Start: The Golden Rules

1. **Never share secrets** - API keys, passwords, tokens = NEVER
2. **Sanitize before sharing** - Remove real data, use placeholders
3. **Review before running** - AI code can have vulnerabilities
4. **Use .env properly** - Keep credentials out of conversations
5. **Assume AI logs everything** - Public AI services may store your prompts

---

## 🔒 What NEVER to Share with AI

### ❌ Absolute No-Go List

```markdown
🔴 NEVER SHARE:
- API keys, access tokens, secret keys
- Database credentials (usernames/passwords)
- Private SSH keys or certificates
- OAuth client secrets
- Environment variables with real values
- Production connection strings
- Customer/user data (emails, names, IDs)
- Internal IP addresses or network topology
- Proprietary algorithms or trade secrets
- Unannounced features or roadmap details
```

### ⚠️ Be Extremely Careful With:

- Schema designs (use simplified versions)
- Business logic (generalize the concept)
- Error messages with stack traces (may reveal paths/structure)
- Configuration files (sanitize first)
- Dependency versions (potential vulnerability disclosure)

---

## ✅ Safe Practices for Daily Coding

### **1. Code Sharing - Do This:**

**BAD** ❌
```python
# DON'T DO THIS
AWS_KEY = "AKIAIOSFODNN7EXAMPLE"
db_password = "MySecretP@ssw0rd123"
conn = psycopg2.connect(
    host="prod-db.company.com",
    user="admin",
    password=db_password
)
```

**GOOD** ✅
```python
# DO THIS INSTEAD
import os
AWS_KEY = os.getenv("AWS_ACCESS_KEY")
db_password = os.getenv("DB_PASSWORD")
conn = psycopg2.connect(
    host=os.getenv("DB_HOST"),
    user=os.getenv("DB_USER"),
    password=db_password
)
```

### **2. Debugging - Sanitize First:**

**BAD** ❌
```
"My API is failing. Here's the error:
 Error: Invalid API key 'sk-proj-abc123xyz789'
 at line 42 in /Users/john/company/secret-project/auth.py"
```

**GOOD** ✅
```
"Getting 'Invalid API key' error when calling external API.
 Error occurs during authentication. How do I debug this?"
```

### **3. Data Examples - Use Fake Data:**

**BAD** ❌
```javascript
// Real customer data
const user = {
  email: "john.smith@clientcompany.com",
  phone: "+1-555-0123",
  ssn: "123-45-6789"
}
```

**GOOD** ✅
```javascript
// Synthetic test data
const user = {
  email: "user@example.com",
  phone: "+1-555-0000",
  id: "user_12345"
}
```

---

## 🛡️ Security Checklist (Daily Use)

### Before Sharing Code with AI:

- [ ] Remove all API keys, tokens, and passwords
- [ ] Replace real URLs with example.com or localhost
- [ ] Change database/server names to generic placeholders
- [ ] Remove or fake user data (emails, names, IDs)
- [ ] Strip out file paths that reveal structure
- [ ] Check for hardcoded secrets in comments
- [ ] Remove internal tool/service names if proprietary

### After Getting AI-Generated Code:

- [ ] **Read the entire code** - don't blindly copy-paste
- [ ] Check for SQL injection vulnerabilities
- [ ] Look for XSS (Cross-Site Scripting) risks
- [ ] Verify input validation exists
- [ ] Check error handling doesn't leak info
- [ ] Ensure no new hardcoded secrets
- [ ] Test edge cases and boundary conditions
- [ ] Run linter/security scanner (eslint, bandit, etc.)
- [ ] Review dependencies for known vulnerabilities

### Weekly Hygiene:

- [ ] Audit your AI conversation history
- [ ] Delete sensitive conversations from AI chat history
- [ ] Review shared code snippets for accidental leaks
- [ ] Update .gitignore to exclude new secret files
- [ ] Rotate any credentials that might have been exposed

---

## 🎯 Common Developer Scenarios

### **Scenario: Asking for Code Help**

✅ **Good Prompt:**
```
"I need to validate user input in Express.js to prevent SQL injection.
What's the best practice for parameterized queries?"
```

❌ **Bad Prompt:**
```
"Here's my Express route with MySQL query:
app.post('/login', (req, res) => {
  const query = `SELECT * FROM users WHERE email='${req.body.email}'`;
  // ... includes actual database structure
})"
```

### **Scenario: Debugging API Integration**

✅ **Good Approach:**
```
"I'm integrating with a REST API that requires OAuth 2.0.
Getting 401 errors. What are common OAuth flow issues?"

# Share sanitized request structure:
POST /oauth/token
{
  "client_id": "[CLIENT_ID]",
  "client_secret": "[CLIENT_SECRET]",
  "grant_type": "client_credentials"
}
```

❌ **Bad Approach:**
```
"Here's my .env file with Stripe API keys, why isn't it working?
STRIPE_SECRET_KEY=sk_live_51H..."
```

### **Scenario: Architecture Review**

✅ **Good Approach:**
```
"I'm designing a microservices architecture with:
- API Gateway
- Auth Service
- User Service (PostgreSQL)
- Message Queue (Redis)

What security best practices should I follow?"
```

❌ **Bad Approach:**
```
"Here's our complete AWS infrastructure diagram with:
- VPC IDs
- Subnet configurations  
- Internal service endpoints
- Load balancer DNS names"
```

---

## 🔧 Tool-Specific Precautions

### **GitHub Copilot / Cursor / VS Code AI**

- ✅ Review suggestions before accepting
- ✅ Disable for files containing secrets (.env, config)
- ✅ Check your IDE's AI privacy settings
- ⚠️ Be aware: Code context is sent to AI servers
- ⚠️ Don't let it auto-complete credentials

### **ChatGPT / Claude / Gemini (Web)**

- ✅ Use "Private/Incognito" conversation modes when available
- ✅ Delete conversations containing sensitive info
- ✅ Never upload proprietary company code directly
- ⚠️ Assume conversations may be logged/reviewed
- ⚠️ Check if your company allows public AI tools

### **Enterprise AI (Azure OpenAI, AWS Bedrock)**

- ✅ Preferred for work-related queries (better privacy)
- ✅ Still sanitize credentials and PII
- ✅ Follow company policies on data classification
- ⚠️ Understand your company's AI usage policies

---

## 📝 Quick Reference Templates

### Template 1: Asking for Code Review
```markdown
I wrote this [LANGUAGE] code to [PURPOSE].
Are there any security vulnerabilities or best practice violations?

[SANITIZED CODE HERE - no secrets, fake data]

Specifically concerned about:
- Input validation
- SQL injection
- XSS
```

### Template 2: Debugging Help
```markdown
Getting this error: "[ERROR MESSAGE - no file paths]"

Context:
- Using [TECHNOLOGY/FRAMEWORK]
- Trying to [OBJECTIVE]
- Expected: [EXPECTED BEHAVIOR]
- Actual: [ACTUAL BEHAVIOR]

[MINIMAL REPRODUCIBLE EXAMPLE - sanitized]
```

### Template 3: Architecture Question
```markdown
Designing a system that needs to:
1. [REQUIREMENT 1]
2. [REQUIREMENT 2]
3. [REQUIREMENT 3]

Considering:
- [OPTION A]
- [OPTION B]

What are the security and scalability trade-offs?
```

---

## ⚡ Emergency: What If I Accidentally Shared Secrets?

### Immediate Actions (Within 5 minutes):

1. **Stop using that credential immediately**
2. **Revoke/rotate the compromised secret**
   - API keys: Regenerate in provider console
   - Passwords: Change immediately  
   - Tokens: Revoke and create new ones
3. **Delete the AI conversation** (if possible)
4. **Notify your security team** (if applicable)

### Follow-up (Within 24 hours):

1. **Audit where the secret was used**
2. **Check logs for unauthorized access**
3. **Update your secrets management**
4. **Review related credentials** (rotate if shared same pattern)
5. **Document the incident** (for future prevention)

### Prevention Going Forward:

- Use environment variables (.env files)
- Utilize secrets managers (AWS Secrets Manager, HashiCorp Vault)
- Enable secret scanning (GitHub Secret Scanning, GitGuardian)
- Set up pre-commit hooks to catch secrets

---

## 🎓 Best Practices Summary

### The 5-Second Rule Before Sharing:

1. **"Would this help a hacker?"** → Don't share
2. **"Is this customer data?"** → Don't share
3. **"Could I show this at a conference?"** → Probably safe
4. **"Would my boss approve?"** → If no, don't share
5. **"Can I replace it with fake data?"** → Do it

### Environment Setup Best Practices:

```bash
# Your project structure should be:
project/
├── .env                    # ← NEVER share (add to .gitignore)
├── .env.example           # ← Safe to share (template only)
├── src/
│   └── config.js          # ← Use process.env, not hardcoded
└── .gitignore             # ← Must include .env, secrets/
```

### Config File Template (Safe to Share):

```bash
# .env.example
DATABASE_URL=postgresql://user:password@localhost:5432/dbname
API_KEY=your_api_key_here
JWT_SECRET=your_jwt_secret_here
REDIS_URL=redis://localhost:6379

# Instructions: 
# 1. Copy to .env
# 2. Replace with actual values
# 3. Never commit .env to git
```

---

## 📚 Useful Tools & Resources

### Security Scanners (Run Before Committing):

- **git-secrets**: Prevents committing secrets
- **TruffleHog**: Finds secrets in git history
- **GitGuardian**: Real-time secret detection
- **Bandit** (Python): Security linter
- **ESLint security plugins** (JavaScript)
- **gosec** (Go): Security checker

### Installation Example:

```bash
# Install git-secrets
brew install git-secrets

# Set up hooks in your repo
cd your-project
git secrets --install
git secrets --register-aws
```

### Regular Security Practices:

```bash
# Before committing
git diff  # Review what you're committing

# Scan for secrets
trufflehog git file://. --only-verified

# Check dependencies for vulnerabilities
npm audit  # Node.js
pip audit  # Python
```

---

## 🎯 Final Checklist: Daily Workflow

**Every Morning:**
- [ ] Review AI tool permissions and settings
- [ ] Check company's AI usage policy for updates

**Before Each AI Interaction:**
- [ ] Sanitize code/data before sharing
- [ ] Remove all credentials and secrets
- [ ] Use fake/example data

**After Getting AI Response:**
- [ ] Review code thoroughly before using
- [ ] Test for security vulnerabilities
- [ ] Validate against documentation

**Before Committing Code:**
- [ ] Run security linters
- [ ] Check .gitignore includes secrets
- [ ] Scan for accidentally included credentials

**Weekly:**
- [ ] Clear sensitive AI conversation history
- [ ] Audit what you've shared with AI tools
- [ ] Rotate any credentials you're unsure about

---

## 💡 Remember

> **AI is a copilot, not an autopilot.**  
> You are still responsible for code security and quality.

### Key Mindset:

- 🧠 **Think critically** - AI can be wrong
- 🔍 **Always validate** - Don't trust blindly
- 🔒 **Security first** - When in doubt, sanitize
- 📖 **Keep learning** - AI security is evolving

---

**Stay safe, code smart! 🚀**

*Last Updated: January 2026*
