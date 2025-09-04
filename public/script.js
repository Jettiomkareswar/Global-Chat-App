const socket = io();
const form = document.getElementById('form');
const input = document.getElementById('input');
const username = document.getElementById('username');
const messages = document.getElementById('messages');

socket.on('load messages', function(msgs) {
  messages.innerHTML = '';
  msgs.forEach(msg => {
    const item = document.createElement('div');
    item.textContent = `${msg.username}: ${msg.message}`;
    messages.appendChild(item);
  });
  messages.scrollTop = messages.scrollHeight;
});

socket.on('chat message', function(msg) {
  const item = document.createElement('div');
  item.textContent = `${msg.username}: ${msg.message}`;
  messages.appendChild(item);
  messages.scrollTop = messages.scrollHeight;
});

form.addEventListener('submit', function(e) {
  e.preventDefault();
  if (input.value && username.value) {
    socket.emit('chat message', { username: username.value, message: input.value });
    input.value = '';
  }
});