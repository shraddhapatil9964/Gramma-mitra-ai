// Initialize Socket.IO connection
const socket = io();

// DOM elements
const chatMessages = document.getElementById('chatMessages');
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');

// Message handling
function addMessage(message, isUser = false, category = null, additionalHelp = null) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
    
    let messageContent = '';
    
    if (!isUser && category && category !== 'general') {
        messageContent += `<div class="category-tag">${category}</div>`;
    }
    
    messageContent += `<div class="message-text">${message}</div>`;
    
    if (!isUser && additionalHelp) {
        messageContent += `<div class="additional-help">${additionalHelp}</div>`;
    }
    
    messageDiv.innerHTML = messageContent;
    chatMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'typing-indicator';
    typingDiv.id = 'typing-indicator';
    typingDiv.innerHTML = `
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
    `;
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

function sendMessage() {
    const message = messageInput.value.trim();
    if (!message) return;
    
    // Add user message to chat
    addMessage(message, true);
    
    // Show typing indicator
    showTypingIndicator();
    
    // Send message to server
    socket.emit('user-message', { message });
    
    // Clear input
    messageInput.value = '';
    sendButton.disabled = true;
    
    // Re-enable send button after a short delay
    setTimeout(() => {
        sendButton.disabled = false;
    }, 1000);
}

// Event listeners
sendButton.addEventListener('click', sendMessage);

messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

messageInput.addEventListener('input', () => {
    sendButton.disabled = messageInput.value.trim() === '';
});

// Socket event listeners
socket.on('bot-message', (data) => {
    hideTypingIndicator();
    addMessage(data.message, false, data.category, data.additionalHelp);
});

socket.on('connect', () => {
    console.log('Connected to server');
});

socket.on('disconnect', () => {
    console.log('Disconnected from server');
    addMessage('Connection lost. Please refresh the page to reconnect.', false);
});

// Helper function for category suggestions
function suggestMessage(message) {
    messageInput.value = message;
    messageInput.focus();
    sendButton.disabled = false;
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    messageInput.focus();
    sendButton.disabled = true;
    
    // Remove duplicate welcome message - server will send it
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
        // Reconnect if needed when page becomes visible
        if (!socket.connected) {
            socket.connect();
        }
    }
});