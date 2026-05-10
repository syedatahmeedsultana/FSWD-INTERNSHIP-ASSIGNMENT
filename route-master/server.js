const express = require("express");
const app = express();

// Books route
app.get("/books", (req, res) => {
  res.send([
    { id: 1, name: "Harry Potter" },
    { id: 2, name: "Rich Dad Poor Dad" }
  ]);
});

// Authors route
app.get("/authors", (req, res) => {
  res.send([
    { id: 1, name: "J.K. Rowling" },
    { id: 2, name: "Robert Kiyosaki" }
  ]);
});

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to Bookstore API");
});

// Start server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});