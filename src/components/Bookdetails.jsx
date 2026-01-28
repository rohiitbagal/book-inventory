import { useEffect, useState } from "react";
import { getBookById } from "../services/bookService";
import { useParams } from "react-router-dom";

function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    getBookById(id)
      .then(setBook)
      .catch((err) => {
        console.error("Error loading book:", err);
        setBook({}); // Set empty object to stop loading
      });
  }, [id]);

  if (!book)
    return (
      <div className="details-wrapper">
        <div className="details-container">
          <p>Loading...</p>
        </div>
      </div>
    );

  return (
    <div className="details-wrapper">
      <div className="details-container">
        <h2>{book.title}</h2>
        <p>
          <b>Author:</b> {book.author}
        </p>
        <p>
          <b>Email:</b> {book.email}
        </p>
        <p>
          <b>Age:</b> {book.age}
        </p>
        <p>
          <b>Publisher:</b> {book.publisher}
        </p>
        <p>
          <b>Published:</b> {book.publishedDate}
        </p>
        <p>
          <b>Description:</b> {book.description}
        </p>
      </div>
    </div>
  );
}

export default BookDetails;
