'use strict';

let stompClient = null;
let username = null;
let userAvatar = null;

// DOM Elements
const usernamePage = document.querySelector('#username-page');
const chatPage = document.querySelector('#chat-page');
const usernameForm = document.querySelector('#usernameForm');
const messageForm = document.querySelector('#messageForm');
const messageInput = document.querySelector('#message');
const messageArea = document.querySelector('#messageArea');
const connectingElement = document.querySelector('.connecting');
const botTypingIndicator = document.querySelector('#bot-typing');

// Colors for user avatars
const colors = [
    '#2196F3', '#32c787', '#00BCD4', '#ff5652',
    '#ffc107', '#ff85af', '#FF9800', '#39bbb0'
];

// Connect to WebSocket
function connect(event) {
    username = document.querySelector('#name').value.trim();
    
    if (username) {
        usernamePage.classList.add('hidden');
        usernamePage.style.display = 'none';
        chatPage.style.display = 'block';

        // Generate avatar color based on username
        userAvatar = getAvatarColor(username);

        const socket = new SockJS('/ws');
        stompClient = Stomp.over(socket);

        stompClient.connect({}, onConnected, onError);
    }
    event.preventDefault();
}

// On successful connection
function onConnected() {
    // Subscribe to the Public Topic
    stompClient.subscribe('/topic/public', onMessageReceived);

    // Tell your username to the server
    stompClient.send("/app/chat.addUser",
        {},
        JSON.stringify({sender: username, type: 'JOIN'})
    );

    connectingElement.style.display = 'none';
}

// On error
function onError(error) {
    connectingElement.textContent = 'Could not connect to WebSocket server. Please refresh this page to try again!';
    connectingElement.style.color = 'red';
    connectingElement.style.display = 'block';
}

// Send message
function sendMessage(event) {
    const messageContent = messageInput.value.trim();
    
    if (messageContent && stompClient) {
        const chatMessage = {
            sender: username,
            content: messageContent,
            type: 'CHAT',
            timestamp: new Date().getTime()
        };
        
        stompClient.send("/app/chat.sendMessage", {}, JSON.stringify(chatMessage));
        messageInput.value = '';
        
        // Process bot reply after a short delay
        setTimeout(() => {
            showBotTyping();
            setTimeout(() => {
                sendBotReply(messageContent);
            }, 1500);
        }, 500);
    }
    event.preventDefault();
}

// Show bot typing indicator
function showBotTyping() {
    if (botTypingIndicator) {
        botTypingIndicator.classList.remove('hidden');
    }
}

// Hide bot typing indicator
function hideBotTyping() {
    if (botTypingIndicator) {
        botTypingIndicator.classList.add('hidden');
    }
}

// Send bot reply based on message content
function sendBotReply(userMessage) {
    let reply;
    const lowerCaseMessage = userMessage.toLowerCase();
    
    if (lowerCaseMessage.includes('hello') || lowerCaseMessage.includes('hi')) {
        reply = "Hello 👋! How can I help you today?";
    } else if (lowerCaseMessage.includes('time')) {
        reply = "The current time is " + new Date().toLocaleTimeString();
    } else if (lowerCaseMessage.includes('bye')) {
        reply = "Goodbye! Have a great day 😄";
    } else {
        reply = "I'm here to chat with you. Tell me more!";
    }
    
    const botMessage = {
        sender: 'Bot',
        content: reply,
        type: 'CHAT',
        timestamp: new Date().getTime()
    };
    
    hideBotTyping();
    displayBotMessage(botMessage);
}

// Display bot message
function displayBotMessage(message) {
    const messageElement = document.createElement('li');
    messageElement.classList.add('chat-message', 'other');
    
    const avatarElement = document.createElement('div');
    avatarElement.classList.add('avatar');
    avatarElement.style.backgroundColor = '#9C27B0';
    avatarElement.textContent = 'B';
    messageElement.appendChild(avatarElement);
    
    const usernameElement = document.createElement('div');
    usernameElement.classList.add('username');
    const usernameText = document.createTextNode(message.sender);
    usernameElement.appendChild(usernameText);
    messageElement.appendChild(usernameElement);

    const textElement = document.createElement('div');
    textElement.classList.add('message-content');
    const messageText = document.createTextNode(message.content);
    textElement.appendChild(messageText);
    messageElement.appendChild(textElement);
    
    const timeElement = document.createElement('div');
    timeElement.classList.add('message-time');
    const time = new Date(message.timestamp).toLocaleTimeString();
    const timeText = document.createTextNode(time);
    timeElement.appendChild(timeText);
    messageElement.appendChild(timeElement);

    messageArea.appendChild(messageElement);
    scrollToBottom();
}

function onMessageReceived(payload) {
    const message = JSON.parse(payload.body);

    const messageElement = document.createElement('li');
    
    if (message.type === 'JOIN') {
        messageElement.classList.add('event-message');
        message.content = message.sender + ' joined!';
    } else if (message.type === 'LEAVE') {
        messageElement.classList.add('event-message');
        message.content = message.sender + ' left!';
    } else {
        messageElement.classList.add('chat-message');
        
        const isSelf = message.sender === username;
        messageElement.classList.add(isSelf ? 'self' : 'other');

        // Add avatar for chat messages
        const avatarElement = document.createElement('div');
        avatarElement.classList.add('avatar');
        avatarElement.style.backgroundColor = isSelf ? userAvatar : getAvatarColor(message.sender);
        avatarElement.textContent = message.sender.charAt(0).toUpperCase();
        messageElement.appendChild(avatarElement);

        const usernameElement = document.createElement('div');
        usernameElement.classList.add('username');
        const usernameText = document.createTextNode(message.sender);
        usernameElement.appendChild(usernameText);
        messageElement.appendChild(usernameElement);
    }

    const textElement = document.createElement('div');
    textElement.classList.add('message-content');
    const messageText = document.createTextNode(message.content);
    textElement.appendChild(messageText);
    messageElement.appendChild(textElement);
    
    // Add timestamp
    if (message.timestamp) {
        const timeElement = document.createElement('div');
        timeElement.classList.add('message-time');
        const time = new Date(message.timestamp).toLocaleTimeString();
        const timeText = document.createTextNode(time);
        timeElement.appendChild(timeText);
        messageElement.appendChild(timeElement);
    }

    messageArea.appendChild(messageElement);
    scrollToBottom();
}

// Scroll to bottom of message area
function scrollToBottom() {
    messageArea.scrollTop = messageArea.scrollHeight;
}

function getAvatarColor(messageSender) {
    let hash = 0;
    for (let i = 0; i < messageSender.length; i++) {
        hash = 31 * hash + messageSender.charCodeAt(i);
    }
    const index = Math.abs(hash % colors.length);
    return colors[index];
}

// Add event listeners
usernameForm.addEventListener('submit', connect, true);
messageForm.addEventListener('submit', sendMessage, true);

// Add CSS for hidden class
document.head.insertAdjacentHTML('beforeend', 
    '<style>.hidden { display: none; }</style>'
);

// Add smooth scrolling for all messages
messageArea.style.scrollBehavior = 'smooth';

// Initially hide chat page
chatPage.style.display = 'none';