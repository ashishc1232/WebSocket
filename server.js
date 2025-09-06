const WebSocket = require('ws');

const wss = new WebSocket.Server({ port: 8080 });
console.log(' WebSocket server running on ws://localhost:8080');

wss.on('connection', function connection(ws) {
  console.log(' Client connected');

  ws.on('message', function incoming(message) {
    console.log(' Received:', message);

    let parsed;
    try {
      parsed = JSON.parse(message);
    } catch (e) {
      parsed = { text: message }; // fallback
    }

    const response = {
      type: 'echo',
      payload: parsed
    };

    ws.send(JSON.stringify(response)); //  Only valid JSON sent!
  });
});
