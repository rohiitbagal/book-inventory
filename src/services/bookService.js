const STORAGE_KEY = "books_inventory";

const getStoredBooks = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

const saveBooks = (books) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
};

export const getBooks = () => {
  return Promise.resolve(getStoredBooks());
};

export const getBookById = (id) => {
  const books = getStoredBooks();
  return Promise.resolve(books.find((b) => b.id === Number(id)));
};

export const addBook = (book) => {
  const books = getStoredBooks();
  book.id = Date.now();
  books.push(book);
  saveBooks(books);
  return Promise.resolve();
};

export const updateBook = (id, updatedBook) => {
  const books = getStoredBooks().map((b) =>
    b.id === Number(id) ? { ...updatedBook, id: Number(id) } : b
  );
  saveBooks(books);
  return Promise.resolve();
};

export const deleteBook = (id) => {
  const books = getStoredBooks().filter((b) => b.id !== Number(id));
  saveBooks(books);
  return Promise.resolve();
};
