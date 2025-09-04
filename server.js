const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const mongoose = require('mongoose');
const path = require('path');

mongoose.connect('mongodb://localhost:27017/chatapp', { useNewUrlParser: true, useUnifiedTopology: true });

const MessageSchema = new mongoose.Schema({
  username: String,
  message: String,
  timestamp: { type: Date, default: Date.now }
});
const Message = mongoose.model('Message', MessageSchema);

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

app.use(express.static(path.join(__dirname, 'public')));

io.on('connection', (socket) => {
  Message.find().sort({ timestamp: 1 }).limit(50).then(msgs => {
    socket.emit('load messages', msgs);
  });

  socket.on('chat message', (data) => {
    const msg = new Message(data);
    msg.save().then(() => {
      io.emit('chat message', data);
    });
  });
});

server.listen(3000, () => console.log('Server running on http://localhost:3000'));