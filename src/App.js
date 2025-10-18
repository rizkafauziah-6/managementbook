import React, { useState } from 'react';

function App() {
  // State untuk menyimpan daftar buku
  const [books, setBooks] = useState([
    { id: 1, title: '1984', author: 'George Orwell' },
    { id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee' },
  ]);

  // State untuk input form
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');

  // State untuk mode editing (Update)
  const [isEditing, setIsEditing] = useState(false);
  const [currentBookId, setCurrentBookId] = useState(null);

  // --- CREATE & UPDATE ---
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !author) {
      alert('Judul dan Penulis tidak boleh kosong!');
      return;
    }

    if (isEditing) {
      // Logic untuk UPDATE
      setBooks(
        books.map((book) =>
          book.id === currentBookId ? { ...book, title, author } : book
        )
      );
      setIsEditing(false);
      setCurrentBookId(null);
    } else {
      // Logic untuk CREATE
      const newBook = {
        id: Date.now(), // Menggunakan timestamp sebagai ID unik
        title: title,
        author: author,
      };
      setBooks([...books, newBook]);
    }

    // Reset form
    setTitle('');
    setAuthor('');
  };

  // --- UPDATE (Persiapan) ---
  // Fungsi ini dipanggil saat tombol "Edit" di klik
  const handleEdit = (book) => {
    setIsEditing(true);
    setCurrentBookId(book.id);
    setTitle(book.title);
    setAuthor(book.author);
  };

  // --- DELETE ---
  const handleDelete = (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus buku ini?')) {
      setBooks(books.filter((book) => book.id !== id));
    }
  };

  // --- READ (Ditampilkan di JSX) ---
  return (
    <div className="app-container">
      <h1>Manajemen Buku</h1>

      {/* Form untuk Create dan Update */}
      <form onSubmit={handleSubmit} className="book-form">
        <input
          type="text"
          placeholder="Judul Buku"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Penulis"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
        <button type="submit" className={isEditing ? 'btn-update' : 'btn-add'}>
          {isEditing ? 'Update Buku' : 'Tambah Buku'}
        </button>
      </form>

      {/* Daftar Buku (READ) */}
      <div className="book-list">
        {books.length > 0 ? (
          books.map((book) => (
            <div key={book.id} className="book-item">
              <div className="book-details">
                <h3>{book.title}</h3>
                <p>oleh: {book.author}</p>
              </div>
              <div className="book-actions">
                <button onClick={() => handleEdit(book)} className="btn-edit">
                  Edit
                </button>
                <button onClick={() => handleDelete(book.id)} className="btn-delete">
                  Hapus
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="no-books-message">Tidak ada buku dalam daftar.</p>
        )}
      </div>
    </div>
  );
}

export default App;