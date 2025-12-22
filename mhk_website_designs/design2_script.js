// Matrix Rain Effect
const matrixCanvas = document.getElementById('matrix-canvas');
const matrixCtx = matrixCanvas.getContext('2d');

matrixCanvas.width = window.innerWidth;
matrixCanvas.height = window.innerHeight;

const matrixChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()';
const fontSize = 14;
const columns = matrixCanvas.width / fontSize;
const drops = [];

for (let i = 0; i < columns; i++) {
    drops[i] = Math.random() * -100;
}

function drawMatrix() {
    matrixCtx.fillStyle = 'rgba(5, 5, 8, 0.05)';
    matrixCtx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);

    matrixCtx.fillStyle = '#00f3ff';
    matrixCtx.font = fontSize + 'px monospace';

    for (let i = 0; i < drops.length; i++) {
        const text = matrixChars[Math.floor(Math.random() * matrixChars.length)];
        matrixCtx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > matrixCanvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}

setInterval(drawMatrix, 50);

// 3D Globe with Network Visualization
const globeCanvas = document.getElementById('globe-canvas');
const globeCtx = globeCanvas.getContext('2d');

globeCanvas.width = 500;
globeCanvas.height = 500;

class Node3D {
    constructor() {
        this.theta = Math.random() * Math.PI * 2;
        this.phi = Math.random() * Math.PI;
        this.radius = 150;
        this.rotation = 0;
    }

    project(angleY, angleX) {
        const x = this.radius * Math.sin(this.phi + angleX) * Math.cos(this.theta + angleY);
        const y = this.radius * Math.sin(this.phi + angleX) * Math.sin(this.theta + angleY);
        const z = this.radius * Math.cos(this.phi + angleX);

        const scale = 250 / (250 + z);
        const x2d = x * scale + globeCanvas.width / 2;
        const y2d = y * scale + globeCanvas.height / 2;

        return { x: x2d, y: y2d, z: z, scale: scale };
    }
}

const nodes = [];
for (let i = 0; i < 100; i++) {
    nodes.push(new Node3D());
}

let rotation = 0;

function drawGlobe() {
    globeCtx.clearRect(0, 0, globeCanvas.width, globeCanvas.height);

    rotation += 0.005;

    const projected = nodes.map(node => ({
        ...node.project(rotation, 0.3),
        node: node
    })).sort((a, b) => a.z - b.z);

    // Draw connections
    globeCtx.strokeStyle = 'rgba(0, 243, 255, 0.1)';
    globeCtx.lineWidth = 1;

    for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
            const dx = projected[i].x - projected[j].x;
            const dy = projected[i].y - projected[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 80) {
                const alpha = (1 - distance / 80) * 0.3;
                globeCtx.strokeStyle = `rgba(0, 243, 255, ${alpha})`;
                globeCtx.beginPath();
                globeCtx.moveTo(projected[i].x, projected[i].y);
                globeCtx.lineTo(projected[j].x, projected[j].y);
                globeCtx.stroke();
            }
        }
    }

    // Draw nodes
    projected.forEach(p => {
        const size = 2 + p.scale * 2;
        const alpha = (p.z + 150) / 300;

        globeCtx.fillStyle = `rgba(0, 243, 255, ${alpha})`;
        globeCtx.beginPath();
        globeCtx.arc(p.x, p.y, size, 0, Math.PI * 2);
        globeCtx.fill();

        // Glow effect
        const gradient = globeCtx.createRadialGradient(p.x, p.y, 0, p.x, p.y, size * 3);
        gradient.addColorStop(0, `rgba(0, 243, 255, ${alpha * 0.5})`);
        gradient.addColorStop(1, 'rgba(0, 243, 255, 0)');
        globeCtx.fillStyle = gradient;
        globeCtx.beginPath();
        globeCtx.arc(p.x, p.y, size * 3, 0, Math.PI * 2);
        globeCtx.fill();
    });

    requestAnimationFrame(drawGlobe);
}

drawGlobe();

// Animated Counter for Stats
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = Math.ceil(target);
            clearInterval(timer);
        } else {
            element.textContent = Math.ceil(current);
        }
    }, 20);
}

// Intersection Observer for stats animation
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            const target = parseInt(entry.target.getAttribute('data-target'));
            animateCounter(entry.target, target);
            entry.target.classList.add('animated');
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number').forEach(stat => {
    statsObserver.observe(stat);
});

// Chatbot Functionality
let chatOpen = false;

function toggleChat() {
    const panel = document.getElementById('chat-panel');
    chatOpen = !chatOpen;
    if (chatOpen) {
        panel.classList.add('active');
    } else {
        panel.classList.remove('active');
    }
}

function sendChatMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();

    if (message === '') return;

    addChatMessage(message, 'user');
    input.value = '';

    setTimeout(() => {
        const response = generateResponse(message);
        addChatMessage(response, 'bot');
    }, 1000);
}

function addChatMessage(text, sender) {
    const messagesContainer = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-msg`;

    messageDiv.innerHTML = `
        <div class="msg-avatar">${sender === 'bot' ? 'AI' : 'U'}</div>
        <div class="msg-content">
            <div class="msg-text">${text}</div>
        </div>
    `;

    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function generateResponse(message) {
    const lower = message.toLowerCase();

    const responses = {
        ai: "⚡ Our AI Solutions leverage cutting-edge machine learning, deep learning, and NLP. We've deployed over 150 AI models for clients worldwide. Want to explore specific use cases?",
        cloud: "☁️ We specialize in AWS & Azure native development, seamless cloud migrations, and hybrid solutions. Our team holds advanced cloud certifications. Ready to transform your infrastructure?",
        data: "📊 Our Data Engineering services process petabytes of data with real-time streaming, robust ETL pipelines, and data lakes. What's your biggest data challenge?",
        price: "💰 We offer flexible pricing tailored to your needs - from project-based to retainer models. Let's schedule a consultation to discuss your requirements. Should I connect you with our solutions architect?",
        contact: "📞 Excellent! Reach us at contact@mhktechinc.com or schedule a call via our website. Our response time is typically under 4 hours. What solution area interests you most?",
        hello: "👋 Welcome to MHK Tech! I'm your AI assistant powered by our proprietary NLP engine. I can help you explore AI Solutions, Cloud Infrastructure, Data Engineering, or IT Services. What would you like to know?",
        help: "🔧 I can assist with: \n• AI & ML Solutions\n• Cloud Migration & Services\n• Data Engineering & Analytics\n• IT Consulting & Support\n• Pricing & Consultation Scheduling\n\nWhat interests you?"
    };

    for (let key in responses) {
        if (lower.includes(key)) {
            return responses[key];
        }
    }

    return "🤖 Great question! Our team excels in AI, Cloud, Data Engineering, and IT Services. We've transformed operations for 500+ clients across industries. Which domain aligns with your needs?";
}

function handleChatKey(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Scroll-triggered card animations
const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.cyber-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(50px)';
    card.style.transition = 'all 0.6s ease';
    cardObserver.observe(card);
});

// Parallax effect on mouse move
document.addEventListener('mousemove', (e) => {
    const moveX = (e.clientX - window.innerWidth / 2) / 50;
    const moveY = (e.clientY - window.innerHeight / 2) / 50;

    document.querySelectorAll('.cyber-card').forEach(card => {
        card.style.transform = `translateX(${moveX}px) translateY(${moveY}px)`;
    });
});

// Window resize handler
window.addEventListener('resize', () => {
    matrixCanvas.width = window.innerWidth;
    matrixCanvas.height = window.innerHeight;
});

// Add typing indicator
function showTypingIndicator() {
    const messagesContainer = document.getElementById('chat-messages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot-msg typing-indicator';
    typingDiv.id = 'typing';
    typingDiv.innerHTML = `
        <div class="msg-avatar">AI</div>
        <div class="msg-content">
            <div class="msg-text">
                <span></span><span></span><span></span>
            </div>
        </div>
    `;
    messagesContainer.appendChild(typingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function removeTypingIndicator() {
    const typing = document.getElementById('typing');
    if (typing) typing.remove();
}
