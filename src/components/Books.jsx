import { useState, useEffect } from "react";
import styles from "./Books.module.css";

import BookCard from "./BookCard";
import SideCard from "./SideCard";
import SearchBox from "./SearchBox";

import { books as bookData } from "../constants/mockData";

function Books() {
  const [liked, setLiked] = useState([]);
  const [search, setSearch] = useState("");
  const [books, setBooks] = useState(bookData);

  const handleLikedList = (book, status) => {
    if (status) {
      const newLikedList = liked.filter((i) => i.id !== book.id);
      setLiked(newLikedList);
    } else {
      setLiked((liked) => [...liked, book]);
    }
  };

  useEffect(() => {
    const q = (search || "").trim().toLowerCase();

    if (!q) {
      setBooks(bookData);
      return;
    }

    const chars = Array.from(new Set(q.replace(/\s+/g, "").split("")));

    const newBooks = bookData.filter((book) => {
      const title = (book.title || "").toLowerCase();
      return chars.every((ch) => title.includes(ch));
    });

    setBooks(newBooks);
  }, [search]);

  return (
    <>
      <SearchBox search={search} setSearch={setSearch} />
      <div className={styles.container}>
        <div className={styles.cards}>
          {books.map((book) => (
            <BookCard
              key={book.id}
              data={book}
              handleLikedList={handleLikedList}
            />
          ))}
        </div>
        {!!liked.length && (
          <div className={styles.favorite}>
            <h4>Favorites</h4>
            {liked.map((book) => (
              <SideCard key={book.id} data={book} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
export default Books;
