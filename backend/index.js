const express = require('express');
const cors = require('cors');
const logger = require('../logging/logger');

const app = express();

app.use(cors());
app.use(express.json());
app.use(logger);

let notifications = [
  { id: 1, message: "Result announced", type: "Result" },
  { id: 2, message: "Placement drive", type: "Placement" },
  { id: 3, message: "Event happening", type: "Event" }
];

app.get('/notifications', (req, res) => {
  let result = notifications;

  if (req.query.type) {
    result = result.filter(n => n.type === req.query.type);
  }

  res.json(result);
});

app.listen(3000);