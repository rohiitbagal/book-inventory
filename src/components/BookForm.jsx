import { useEffect, useState } from "react";
import { addBook, getBookById, updateBook } from "../services/bookService";
import { useNavigate, useParams } from "react-router-dom";

function BookForm() {
  const [book, setBook] = useState({
    title: "",
    author: "",
    email: "",
    age: "",
    publisher: "",
    publishedDate: "",
    description: "",
  });

  const [errors, setErrors] = useState({});
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      getBookById(id)
        .then((data) => {
          if (data) setBook(data);
        })
        .catch((err) => console.error("Error loading book:", err));
    }
  }, [id]);

  const validate = () => {
    let err = {};

    if (!book.title.trim()) err.title = "Title is required";
    if (!book.author.trim()) err.author = "Author is required";
    if (!/^\S+@\S+\.\S+$/.test(book.email)) err.email = "Enter valid email";
    if (!book.age || book.age < 1) err.age = "Enter valid age";
    if (!book.publisher.trim()) err.publisher = "Publisher is required";
    if (!book.publishedDate) err.publishedDate = "Select date";
    if (!book.description || book.description.length < 10)
      err.description = "Minimum 10 characters";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBook({ ...book, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      id ? await updateBook(id, book) : await addBook(book);
      navigate("/");
    } catch (error) {
      console.error("Error saving book:", error);
    }
  };

  return (
    <div className="form-wrapper">
      <div className="form-container">
        <h2>{id ? "Edit Book" : "Add Book"}</h2>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              name="title"
              className="form-control"
              value={book.title}
              onChange={handleChange}
            />
            {errors.title && (
              <small className="text-danger">{errors.title}</small>
            )}
          </div>

          <div className="form-group">
            <label>Author</label>
            <input
              type="text"
              name="author"
              className="form-control"
              value={book.author}
              onChange={handleChange}
            />
            {errors.author && (
              <small className="text-danger">{errors.author}</small>
            )}
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={book.email}
              onChange={handleChange}
            />
            {errors.email && (
              <small className="text-danger">{errors.email}</small>
            )}
          </div>

          <div className="form-group">
            <label>Age</label>
            <input
              type="number"
              name="age"
              min="1"
              className="form-control"
              value={book.age}
              onChange={handleChange}
            />
            {errors.age && <small className="text-danger">{errors.age}</small>}
          </div>

          <div className="form-group">
            <label>Publisher</label>
            <input
              type="text"
              name="publisher"
              className="form-control"
              value={book.publisher}
              onChange={handleChange}
            />
            {errors.publisher && (
              <small className="text-danger">{errors.publisher}</small>
            )}
          </div>

          <div className="form-group">
            <label>Published Date</label>
            <input
              type="date"
              name="publishedDate"
              className="form-control"
              value={book.publishedDate}
              onChange={handleChange}
            />
            {errors.publishedDate && (
              <small className="text-danger">{errors.publishedDate}</small>
            )}
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              rows="4"
              className="form-control"
              value={book.description}
              onChange={handleChange}
            />
            {errors.description && (
              <small className="text-danger">{errors.description}</small>
            )}
          </div>

          <button className="btn btn-success">Save Book</button>
        </form>
      </div>
    </div>
  );
}

export default BookForm;
