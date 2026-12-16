function QuoteCard({ quote, loading, error, isSaved, onNewQuote, onSave }) {
  return (
    <div className="card">
      {loading && <p className="status-msg">Loading quote...</p>}

      {!loading && error && (
        <div>
          <p className="error-msg">{error}</p>
          <button className="btn btn-primary" onClick={onNewQuote}>
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && quote && (
        <div>
          <p className="quote-text">"{quote.quote}"</p>
          <p className="quote-author">- {quote.author}</p>

          <div className="quote-actions">
            <button className="btn btn-primary" onClick={onNewQuote}>
              New Quote
            </button>
            <button
              className="btn btn-save"
              onClick={onSave}
              disabled={isSaved}
            >
              {isSaved ? "Saved" : "Save to Vault"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default QuoteCard;
