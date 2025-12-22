// Particle System Animation
const particlesCanvas = document.getElementById('particles-canvas');
const pCtx = particlesCanvas.getContext('2d');

particlesCanvas.width = window.innerWidth;
particlesCanvas.height = window.innerHeight;

class InteractiveParticle {
    constructor() {
        this.x = Math.random() * particlesCanvas.width;
        this.y = Math.random() * particlesCanvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 1;
        this.speedY = (Math.random() - 0.5) * 1;
        this.color = this.randomColor();
    }

    randomColor() {
        const colors = [
            'rgba(124, 58, 237, ',
            'rgba(59, 130, 246, ',
            'rgba(236, 72, 153, ',
            'rgba(6, 182, 212, '
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > particlesCanvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > particlesCanvas.height) this.speedY *= -1;
    }

    draw() {
        pCtx.fillStyle = this.color + '0.6)';
        pCtx.beginPath();
        pCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        pCtx.fill();

        // Glow effect
        const gradient = pCtx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 3);
        gradient.addColorStop(0, this.color + '0.4)');
        gradient.addColorStop(1, this.color + '0)');
        pCtx.fillStyle = gradient;
        pCtx.beginPath();
        pCtx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
        pCtx.fill();
    }
}

const particles = [];
const particleCount = 80;

for (let i = 0; i < particleCount; i++) {
    particles.push(new InteractiveParticle());
}

function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 150) {
                pCtx.strokeStyle = `rgba(124, 58, 237, ${0.15 * (1 - distance / 150)})`;
                pCtx.lineWidth = 1;
                pCtx.beginPath();
                pCtx.moveTo(particles[i].x, particles[i].y);
                pCtx.lineTo(particles[j].x, particles[j].y);
                pCtx.stroke();
            }
        }
    }
}

function animateParticles() {
    pCtx.clearRect(0, 0, particlesCanvas.width, particlesCanvas.height);

    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });

    connectParticles();
    requestAnimationFrame(animateParticles);
}

animateParticles();

// Mouse interaction with particles
let mouse = { x: null, y: null, radius: 100 };

window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;

    particles.forEach(particle => {
        const dx = mouse.x - particle.x;
        const dy = mouse.y - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < mouse.radius) {
            const force = (mouse.radius - distance) / mouse.radius;
            const directionX = dx / distance;
            const directionY = dy / distance;

            particle.x -= directionX * force * 2;
            particle.y -= directionY * force * 2;
        }
    });
});

// Animated Counter for Metrics
function animateValue(element, target, duration = 2000) {
    const start = 0;
    const increment = (target - start) / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = Math.ceil(target);
            clearInterval(timer);
        } else {
            element.textContent = Math.ceil(current);
        }
    }, 16);
}

// Intersection Observer for metrics
const metricsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            const target = parseInt(entry.target.getAttribute('data-value'));
            animateValue(entry.target, target);
            entry.target.classList.add('counted');
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.metric-value').forEach(metric => {
    metricsObserver.observe(metric);
});

// AI Assistant Chatbot Functionality
let assistantOpen = false;

function toggleAssistant() {
    const window = document.getElementById('assistant-window');
    assistantOpen = !assistantOpen;

    if (assistantOpen) {
        window.classList.add('active');
    } else {
        window.classList.remove('active');
    }
}

function sendAssistantMessage() {
    const input = document.getElementById('message-input');
    const message = input.value.trim();

    if (message === '') return;

    appendMessage(message, 'user');
    input.value = '';

    // Simulate typing delay
    setTimeout(() => {
        const response = getAIResponse(message);
        appendMessage(response, 'assistant');
    }, 1200);
}

function appendMessage(text, sender) {
    const messagesContainer = document.getElementById('messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}-message`;

    messageDiv.innerHTML = `
        <div class="message-avatar">${sender === 'assistant' ? 'AI' : 'U'}</div>
        <div class="message-bubble">
            <p>${text}</p>
        </div>
    `;

    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function getAIResponse(userMessage) {
    const lowerMsg = userMessage.toLowerCase();

    const knowledgeBase = {
        ai: {
            keywords: ['ai', 'artificial intelligence', 'machine learning', 'ml', 'deep learning', 'neural'],
            response: "🧠 Our AI Solutions are at the forefront of innovation! We specialize in:\n\n• Machine Learning & Deep Learning\n• Natural Language Processing (NLP)\n• Computer Vision\n• Predictive Analytics\n\nWe've successfully deployed over 150 AI models across industries. What specific AI challenge are you looking to solve?"
        },
        cloud: {
            keywords: ['cloud', 'aws', 'azure', 'infrastructure', 'migration'],
            response: "☁️ Our Cloud Solutions provide enterprise-grade infrastructure:\n\n• AWS & Azure Native Development\n• Seamless Cloud Migrations\n• Hybrid Cloud Architecture\n• 24/7 Security & Compliance\n\nWe help businesses scale efficiently while reducing costs. Would you like to discuss your cloud strategy?"
        },
        data: {
            keywords: ['data', 'analytics', 'etl', 'database', 'big data', 'pipeline'],
            response: "📊 Our Data Engineering expertise transforms raw data into actionable insights:\n\n• Real-time Data Streaming\n• Robust ETL Pipelines\n• Data Lake Architecture\n• Advanced BI & Analytics\n\nWe process petabytes of data daily for global clients. What's your biggest data challenge?"
        },
        it: {
            keywords: ['it services', 'support', 'consulting', 'managed'],
            response: "⚙️ Our IT Services provide comprehensive support:\n\n• Managed IT Services\n• Strategic Technology Consulting\n• Custom Application Development\n• 24/7 Technical Support\n\nWe ensure your systems run smoothly so you can focus on your core business. How can we support your IT needs?"
        },
        pricing: {
            keywords: ['price', 'cost', 'pricing', 'budget', 'quote'],
            response: "💰 We offer flexible pricing models tailored to your needs:\n\n• Project-based pricing\n• Retainer agreements\n• Dedicated team models\n• Hybrid engagement options\n\nOur solutions deliver exceptional ROI. Would you like to schedule a consultation with our solutions architect for a detailed quote?"
        },
        contact: {
            keywords: ['contact', 'reach', 'call', 'email', 'schedule', 'meeting'],
            response: "📞 I'd be happy to connect you with our team!\n\n📧 Email: contact@mhktechinc.com\n📱 Response time: < 4 hours\n\nYou can also schedule a consultation directly through our website. Which solution area interests you most? AI, Cloud, Data Engineering, or IT Services?"
        },
        hello: {
            keywords: ['hello', 'hi', 'hey', 'greetings'],
            response: "👋 Welcome to MHK Tech Inc! I'm your AI-powered assistant, here to help you explore our cutting-edge solutions.\n\n🚀 We specialize in:\n• AI & Machine Learning\n• Cloud Infrastructure\n• Data Engineering\n• IT Services\n\nWhat would you like to learn more about?"
        },
        help: {
            keywords: ['help', 'assist', 'support', 'guide'],
            response: "🤝 I'm here to help! I can provide information about:\n\n✓ Our AI Solutions & ML capabilities\n✓ Cloud Services (AWS/Azure)\n✓ Data Engineering & Analytics\n✓ IT Consulting & Support\n✓ Pricing & Engagement Models\n✓ Scheduling consultations\n\nWhat specific area would you like to explore?"
        }
    };

    // Check knowledge base
    for (const [key, data] of Object.entries(knowledgeBase)) {
        if (data.keywords.some(keyword => lowerMsg.includes(keyword))) {
            return data.response;
        }
    }

    // Default response
    return "🌟 That's an excellent question! MHK Tech Inc has delivered 500+ projects across diverse industries.\n\nOur core expertise:\n• AI & Machine Learning\n• Cloud Solutions (AWS/Azure)\n• Data Engineering\n• IT Services\n\nCould you tell me more about your specific needs? Or would you prefer to speak with one of our specialists?";
}

function handleAssistantKey(event) {
    if (event.key === 'Enter') {
        sendAssistantMessage();
    }
}

// Smooth Scroll Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Intersection Observer for scroll animations
const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

document.querySelectorAll('.solution-card, .process-step').forEach(element => {
    scrollObserver.observe(element);
});

// 3D Card Tilt Effect on Mouse Move
document.querySelectorAll('.solution-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-15px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// Parallax Effect on Scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.gradient-orb');

    parallaxElements.forEach((element, index) => {
        const speed = 0.5 + (index * 0.1);
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Resize Handler
window.addEventListener('resize', () => {
    particlesCanvas.width = window.innerWidth;
    particlesCanvas.height = window.innerHeight;
});

// Loading Animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Enhanced typing indicator
function showTypingIndicator() {
    const messagesContainer = document.getElementById('messages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'chat-message assistant-message typing';
    typingDiv.id = 'typing-indicator';
    typingDiv.innerHTML = `
        <div class="message-avatar">AI</div>
        <div class="message-bubble">
            <p>
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
            </p>
        </div>
    `;
    messagesContainer.appendChild(typingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function removeTypingIndicator() {
    const typing = document.getElementById('typing-indicator');
    if (typing) typing.remove();
}

// Add CSS for typing dots dynamically
const style = document.createElement('style');
style.textContent = `
    .typing-dot {
        display: inline-block;
        width: 8px;
        height: 8px;
        background: currentColor;
        border-radius: 50%;
        margin: 0 3px;
        animation: typing-bounce 1.4s ease-in-out infinite;
    }
    .typing-dot:nth-child(2) { animation-delay: 0.2s; }
    .typing-dot:nth-child(3) { animation-delay: 0.4s; }
    
    @keyframes typing-bounce {
        0%, 60%, 100% { transform: translateY(0); }
        30% { transform: translateY(-10px); }
    }
`;
document.head.appendChild(style);

console.log('🚀 MHK Tech Inc - Premium Website Loaded Successfully!');
console.log('✨ Featuring: 3D Animations, Particle System, AI Chatbot');
