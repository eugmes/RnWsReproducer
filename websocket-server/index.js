const WebSocket = require('ws');

const host = '127.0.0.1';
const port = 9000;
const MESSAGE_SIZE_BYTES = 1024 * 1024;
const server = new WebSocket.Server({ host, port });

server.on('listening', () => {
  console.log(`WebSocket server listening on ws://${host}:${port}`);
});

server.on('error', error => {
  console.error('WebSocket server error:', error.message);
  process.exitCode = 1;
});

server.on('connection', (socket, request) => {
  const client = `${request.socket.remoteAddress}:${request.socket.remotePort}`;
  let messageCount = 0;

  console.log(`WebSocket client connected: ${client}`);

  socket.on('error', error => {
    console.error(`WebSocket client error (${client}): ${error.message}`);
    socket.terminate();
  });

  socket.on('close', (code, reason) => {
    const details = reason.toString();
    console.log(
      `WebSocket client closed: ${client} (code ${code}${
        details ? `, reason: ${JSON.stringify(details)}` : ''
      })`,
    );
  });

  function sendNextMessage() {
    if (socket.readyState !== WebSocket.OPEN) {
      return;
    }

    messageCount += 1;
    const message = `Message ${messageCount}`.padEnd(MESSAGE_SIZE_BYTES, ' ');
    socket.send(message, error => {
      if (error) {
        console.error(`WebSocket send error (${client}): ${error.message}`);
        socket.terminate();
        return;
      }

      setImmediate(sendNextMessage);
    });
  }

  sendNextMessage();
});
