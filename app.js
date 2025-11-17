const express = require('express');

const app = express();
const PORT =3000;

// Middleware
app.use(express.json());

//in memory storage
let books=[
  {id:1, title:"atomic habits", author:"james clear", year:"2001"},
  {id:2, title:"rich dad poor dad", author:"robert", year:"2019"}
];


// Routes

// GET /books with optional filtering by author and genre
app.get('/books', async (req, res) => {
  res.json(books);
});

// POST /books to create a new book
app.post('/books', async (req, res) => {
  const {id, title, author, year } = req.body;
  if (!title || !author) {
    return res.status(400).json({ message: 'Title and author are required' });
  }

  const newBook = {id:books.length+1, title, author, year, };

  try {
    books.push(newBook);
    res.status(201).json(newBook);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


app.put("/books/:id", (req,res)=>{
  const bookid=parseInt(req.params.id);
  const {title,author, year}=req.body;

  const book=books.find(b => b.id===bookid);

  if(!book){
    return res.status(404).json({message:"book not found"});
  }

  book.title=title|| book.title;
  book.author=author|| book.author;
  book.year=year|| book.year;

  res.json(book);
});



// DELETE - Remove a book by ID
app.delete("/books/:id", (req, res) => {
    const bookId = parseInt(req.params.id);

    books = books.filter((b) => b.id !== bookId);

    res.json({ message: "Book deleted successfully" });
});



// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
