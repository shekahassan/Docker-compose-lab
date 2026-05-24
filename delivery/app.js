const express = require('express');
const app = express();
app.use(express.json());

let data = [];

app.get('/', (req, res) => {
    res.json({service: "delivery", data});
});

app.post('/add', (req, res) => {
    data.push(req.body);
    res.json({message: "Added", data});
});

app.listen(3000, () => console.log("delivery running"));
