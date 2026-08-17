const cors = require("cors"); //cross-origin resource share
const express = require("express");
const app = express(); // with this app object, we can control the server

app.use(
  cors({
    origin: ["https://localhost:5500", "http://127.0.0.1:5500"],
  }),
);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});

app.get("/", (req, res) => {
  res.send("Hello, From your Server!");
});

app.get("/profile", (req, res) => {
  res.send("Hello, From your Profile!");
});

app.get("/profile/dashboard", (req, res) => {
  res.send("Hello, From your Profile Dashboard!");
});

app.get("/message", (req, res) => {
  res.json({ message: `Hello from the backend` });
});

app.get("/products", (req, res) => {
  res.json([
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 70000 },
    { id: 3, name: "Camera", price: 100000 },
  ]);
});

app.get("/products/:id", (req, res) => {
  const productId = Number(req.params.id);
  //database / array
  const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 70000 },
    { id: 3, name: "Cmaera", price: 100000 },
  ];

  const requestedProduct = products.find((product) => product.id === productId); // product=> (DB).id===(user)id
  res.json(requestedProduct);
});
