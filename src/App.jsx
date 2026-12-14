import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  // 1) state เก็บข้อความที่ผู้ใช้พิมพ์
  const [searchText, setSearchText] = useState("");
  // 2) state เก็บผลลัพธ์รายชื่อหนังสือที่ได้จาก Server
  const [books, setBooks] = useState([]);

  // 3) ฟังก์ชันไปดึงข้อมูลจาก Server
  const searchBooks = async (query) => {
    try {
      const response = await axios.get(
        `https://openlibrary.org/search.json?q=${query}`
      );
      setBooks(response.data.docs);
    } catch (error) {
      console.log(error);
    }
  };

  // 4) ทุกครั้งที่ searchText เปลี่ยน ให้ไปค้นหาใหม่
  useEffect(() => {
    if (searchText) {
      searchBooks(searchText);
    } else {
      setBooks([]); // ถ้าช่องว่าง ให้ล้างผลลัพธ์
    }
  }, [searchText]);

  return (
    <div className="App">
      <h1>Find a Book</h1>
      <input
        type="text"
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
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
