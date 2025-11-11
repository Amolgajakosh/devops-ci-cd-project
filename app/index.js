const express = require('express');
const os = require('os');
const app = express();
const port = process.env.PORT || 3000;


app.get('/', (req, res) => {
res.send(`<h1>DevOps Demo App</h1><p>Hostname: ${os.hostname()}</p><p><a href='/api/health'>/api/health</a></p>`);
});


app.get('/api/health', (req, res) => {
res.json({ status: 'OK', time: new Date().toISOString(), host: os.hostname() });
});


app.listen(port, () => {
console.log(`Server listening on port ${port}`);
});