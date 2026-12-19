const express = require('express');
const { randomUUID } = require('node:crypto');

const app = express();
const PORT = process.env.PORT || 3000;

const randomString = randomUUID();

const getStatus = () => {
    return `${new Date().toISOString()}: ${randomString}`;
};

setInterval(() => {
    console.log(getStatus());
}, 5000);

app.get('/', (req, res) => {
    res.send(getStatus());
});

app.listen(PORT, () => {
    console.log(`Server started in port ${PORT}`);
});