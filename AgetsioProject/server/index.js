const aiRoutes = require('./routes/aiRoutes');
app.use('/api/ai', aiRoutes);
const mediaRoutes = require('./routes/mediaRoutes');
app.use('/api/media', mediaRoutes);
const protectedRoutes = require('./routes/protectedRoutes');
app.use('/api/protected', protectedRoutes);
const http = require('http');
const server = http.createServer(app);
const io = require('socket.io')(server, {
  cors: { origin: '*' }
});

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('send_message', (data) => {
    io.emit('receive_message', data);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

server.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
