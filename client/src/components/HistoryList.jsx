export default function HistoryList({ history, onSelect, onDelete }) {
  if (!history.length) return null;

  return (
    <div className="card">
      <h2>
        <i className="fa-solid fa-clock-rotate-left"></i>
        Recent Plans
      </h2>
      <ul className="history-list">
        {history.map((item) => (
          <li key={item._id} className="history-item">
            <button
              type="button"
              className="history-item-main"
              onClick={() => onSelect(item)}
            >
              <span>
                {item.name} — {item.goal} ({item.workoutType})
              </span>
              <span className="history-date">
                {new Date(item.createdAt).toLocaleString()}
              </span>
            </button>
            <button
              type="button"
              className="history-delete"
              onClick={() => onDelete(item._id)}
              aria-label="Delete"
            >
              <i className="fa-solid fa-trash"></i>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
