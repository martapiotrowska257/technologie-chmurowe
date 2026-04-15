const cors = require("cors");
const express = require("express");
const crypto = require("crypto");
const app = express();
const port = 3000;

const items = [
  { id: 1, name: "Laptop", price: 1299 },
  { id: 2, name: "Mouse", price: 50 },
];

const backendInstanceId =
  process.env.INSTANCE_ID || crypto.randomBytes(4).toString("hex");

app.use(
  cors({
    origin: ["http://localhost:5500", "http://127.0.0.1:5500"],
  }),
);

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Main page");
});

app.get("/items", (req, res) => {
  res.json(items);
});

app.post("/items", (req, res) => {
  const { name, price } = req.body;
  if (!name) {
    return res.status(400).json({ error: "Brak nazwy produktu" });
  } else if (!price) {
    return res.status(400).json({ error: "Brak ceny produktu" });
  }

  const maxId = items.reduce((acc, item) => {
    return item.id > acc ? item.id : acc;
  }, 0);

  const newItem = {
    id: maxId + 1,
    name,
    price,
  };
  items.push(newItem);
  res.status(201).json({ message: "New item added", item: newItem });
});

app.get("/stats", (req, res) => {
  const numberOfItems = items.length;
  res.json({
    backendInstanceId: backendInstanceId,
    totalItems: numberOfItems,
  });
});

app.listen(port, () => {
  console.log(`App listening at http://localhost:${port}`);
});
