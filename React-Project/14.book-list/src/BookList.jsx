import { useState, useMemo } from 'react';
import './BookList.css';

const allBooks = [
  {
    id: 1,
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt & David Thomas',
    rating: 4.7,
    genre: 'Programming',
  },
  {
    id: 2,
    title: 'Clean Code',
    author: 'Robert C. Martin',
    rating: 4.6,
    genre: 'Programming',
  },
  {
    id: 3,
    title: '1984',
    author: 'George Orwell',
    rating: 4.2,
    genre: 'Dystopian',
  },
  {
    id: 4,
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    rating: 4.5,
    genre: 'History',
  },
  {
    id: 5,
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    rating: 4.0,
    genre: 'Classic',
  },
  {
    id: 6,
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    rating: 4.4,
    genre: 'Fantasy',
  },
  // add more as desired
];

const uniqueGenres = ['All', ...Array.from(new Set(allBooks.map((b) => b.genre)))];

const BookList = () => {
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [favorites, setFavorites] = useState(new Set());

  const filtered = useMemo(() => {
    if (selectedGenre === 'All') return allBooks;
    return allBooks.filter((b) => b.genre === selectedGenre);
  }, [selectedGenre]);

  const toggleFavorite = (id) => {
    setFavorites((prev) => {
      const copy = new Set(prev);
      if (copy.has(id)) copy.delete(id);
      else copy.add(id);
      return copy;
    });
  };

  return (
    <div className="booklist-container">
      <header className="controls">
        <div className="filter-group">
          <label htmlFor="genre-select">Filter by genre:</label>
          <select
            id="genre-select"
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
          >
            {uniqueGenres.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>
        <div className="favorite-summary">
          Favorites: {favorites.size}
        </div>
      </header>

      <div className="books-grid">
        {filtered.map((book) => (
          <div key={book.id} className="book-card">
            <div className="card-header">
              <h3 className="title">{book.title}</h3>
              <button
                aria-label={
                  favorites.has(book.id)
                    ? 'Remove from favorites'
                    : 'Add to favorites'
                }
                className={`fav-btn ${favorites.has(book.id) ? 'favorited' : ''}`}
                onClick={() => toggleFavorite(book.id)}
              >
                {favorites.has(book.id) ? '★' : '☆'}
              </button>
            </div>
            <p className="author">{book.author}</p>
            <div className="meta">
              <div className="rating">Rating: {book.rating.toFixed(1)}</div>
              <div className="genre">{book.genre}</div>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="no-results">No books found in "{selectedGenre}"</div>
        )}
      </div>
    </div>
  );
};

export default BookList;
