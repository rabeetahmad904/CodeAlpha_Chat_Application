// 1. Establish persistent WebSocket connection to our backend server
const socket = io();

const usernameScreen = document.getElementById('username-screen');
const chatScreen = document.getElementById('chat-screen');
const usernameInput = document.getElementById('username-input');
const joinBtn = document.getElementById('join-btn');
const messagesDisplay = document.getElementById('messages-display');
const chatForm = document.getElementById('chat-form');
const messageInput = document.getElementById('message-input');

let currentUsername = '';

// 2. Manage UI Screen States
joinBtn.addEventListener('click', () => {
  const username = usernameInput.value.trim();
  if (username) {
    currentUsername = username;
    usernameScreen.classList.add('hidden');
    chatScreen.classList.remove('hidden');
  }
});

// 3. Listen for Form Submissions to Emit Outbound Chat Packets
chatForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const message = messageInput.value.trim();
  if (message) {
    // Fire the message data up across the socket connection
    socket.emit('chatMessage', {
      username: currentUsername,
      message: message
    });
    
    messageInput.value = '';
    messageInput.focus();
  }
});

// 4. Listen for Broadcast Message Events descending from the server
socket.on('message', (data) => {
  const messageElement = document.createElement('div');
  messageElement.classList.add('msg');
  
  // Format the internal message markup card safely
  messageElement.innerHTML = `
    <div class="meta">
      <strong>${data.username}</strong>
      <span>${data.time}</span>
    </div>
    <p class="text">${data.message}</p>
  `;
  
  messagesDisplay.appendChild(messageElement);
  
  // Keep the scrollbar locked to the latest messages
  messagesDisplay.scrollTop = messagesDisplay.scrollHeight;
});