function FavoritesList({ favorites, search, onSearchChange, onRemove }) {
  const filteredFavorites = favorites.filter((item) => {
    const query = search.toLowerCase();
    return (
      item.quote.toLowerCase().includes(query) ||
      item.author.toLowerCase().includes(query)
    );
  });

  return (
    <div className="card">
      <div className="favorites-header">
        <h2>Saved Quotes ({filteredFavorites.length})</h2>
        <input
          type="text"
          className="search-input"
          placeholder="Search saved quotes..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      {filteredFavorites.length === 0 ? (
        <p className="empty-msg">No saved quotes found.</p>
      ) : (
        <ul className="favorites-list">
          {filteredFavorites.map((item) => (
            <li key={item.id} className="favorite-item">
              <div className="favorite-content">
                <p>"{item.quote}"</p>
                <span>- {item.author}</span>
              </div>
              <button
                className="btn-remove"
                onClick={() => onRemove(item.id)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default FavoritesList;
