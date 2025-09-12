const express = require("express");
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();

// -------------------------
// Task 6: Register new user
// -------------------------
public_users.post("/register", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res
      .status(400)
      .json({ message: "Username and password are required" });
  }

  if (users.some((user) => user.username === username)) {
    return res.status(400).json({ message: "Username already exists" });
  }

  users.push({ username, password });
  return res.status(200).json({ message: "User registered successfully" });
});

// -------------------------
// Task 1: Get all books
// -------------------------
public_users.get("/", function (req, res) {
  return res.status(200).send(JSON.stringify(books, null, 2));
});

// -------------------------
// Task 2: Get book by ISBN
// -------------------------
public_users.get("/isbn/:isbn", function (req, res) {
  const isbn = req.params.isbn;
  if (books[isbn]) {
    return res.status(200).send(JSON.stringify(books[isbn], null, 2));
  } else {
    return res.status(404).json({ message: "Book not found" });
  }
});

// -------------------------
// Task 3: Get books by Author
// -------------------------
public_users.get("/author/:author", function (req, res) {
  const author = req.params.author.toLowerCase();
  let results = [];

  for (let key in books) {
    if (books[key].author.toLowerCase() === author) {
      results.push(books[key]);
    }
  }

  if (results.length > 0) {
    return res.status(200).send(JSON.stringify(results, null, 2));
  } else {
    return res.status(404).json({ message: "No books found by this author" });
  }
});

// -------------------------
// Task 4: Get books by Title
// -------------------------
public_users.get("/title/:title", function (req, res) {
  const title = req.params.title.toLowerCase();
  let results = [];

  for (let key in books) {
    if (books[key].title.toLowerCase() === title) {
      results.push(books[key]);
    }
  }

  if (results.length > 0) {
    return res.status(200).send(JSON.stringify(results, null, 2));
  } else {
    return res.status(404).json({ message: "No books found with this title" });
  }
});

// -------------------------
// Task 5: Get book reviews
// -------------------------
public_users.get("/review/:isbn", function (req, res) {
  const isbn = req.params.isbn;
  if (books[isbn]) {
    return res.status(200).send(JSON.stringify(books[isbn].reviews, null, 2));
  } else {
    return res.status(404).json({ message: "Book not found" });
  }
});

// ---------------------
// Task 10: Get all books (Async/Await)
// ---------------------
public_users.get("/async/books", async (req, res) => {
  try {
    // Simulate fetching with Axios
    let response = await axios.get("http://localhost:5000/");
    return res.status(200).send(response.data);
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Error fetching books", error: err.message });
  }
});

// ---------------------
// Task 11: Get book by ISBN (Promise)
// ---------------------
public_users.get("/async/isbn/:isbn", (req, res) => {
  const isbn = req.params.isbn;

  axios
    .get(`http://localhost:5000/isbn/${isbn}`)
    .then((response) => {
      return res.status(200).send(response.data);
    })
    .catch((err) => {
      return res
        .status(500)
        .json({ message: "Error fetching ISBN", error: err.message });
    });
});

// ---------------------
// Task 12: Get books by Author (Async/Await)
// ---------------------
public_users.get("/async/author/:author", async (req, res) => {
  try {
    let author = req.params.author;
    let response = await axios.get(`http://localhost:5000/author/${author}`);
    return res.status(200).send(response.data);
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Error fetching author", error: err.message });
  }
});

// ---------------------
// Task 13: Get books by Title (Promise)
// ---------------------
public_users.get("/async/title/:title", (req, res) => {
  const title = req.params.title;

  axios
    .get(`http://localhost:5000/title/${title}`)
    .then((response) => {
      return res.status(200).send(response.data);
    })
    .catch((err) => {
      return res
        .status(500)
        .json({ message: "Error fetching title", error: err.message });
    });
});

// Export as before

module.exports.general = public_users;
