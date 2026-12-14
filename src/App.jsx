import "./App.css";
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";


function App() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");

  async function fetchBooks() {
    const response = await axios.get(`https://openlibrary.org/search.json?q=${search}`);
    setBooks(response.data.docs);
  }
  useEffect(() => {
    fetchBooks();
  }, [search]);


  return (
    <div className="App">
      <h1>Find a Book</h1>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <ul>
        {books.map((book) => (
          <li key={book.key}>{book.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
