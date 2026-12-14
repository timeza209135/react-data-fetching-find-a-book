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
        `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}`
      );
      setBooks(response.data.docs);
    } catch (error) {
      console.log(error);
    }
  };

  // 4) ทุกครั้งที่ searchText เปลี่ยน ให้ไปค้นหาใหม่ (แบบ Debounce)
  useEffect(() => {
    const query = searchText.trim();

    if (query.length < 3) {
      setBooks([]);
      return;
    }

    // ① ตั้งเวลา: อีก 500ms ค่อยยิง Request
    const timerId = setTimeout(() => {
      searchBooks(query);
    }, 500);

    // ② Cleanup: ถ้าพิมพ์ตัวใหม่ก่อนครบ 500ms ให้ยกเลิกเวลาเดิม
    return () => clearTimeout(timerId);}, [searchText]);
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
