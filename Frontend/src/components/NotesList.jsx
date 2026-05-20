function NotesList({ notes, onEdit, onDelete }) {
  return (
    <>
      <h2 className="section-title">My Notes</h2>

      {notes.length === 0 ? (
        <p className="paragraph">No notes yet. Create your first note above.</p>
      ) : (
        <div className="notes-list">
          {notes.map((note) => (
            <article key={note._id} className="note-item">
              <div>
                <h3 className="note-title">{note.title}</h3>
                <p className="note-content">{note.content}</p>
              </div>

              <div className="button-row">
                <button type="button" className="button button-secondary" onClick={() => onEdit(note)}>
                  Edit
                </button>
                <button
                  type="button"
                  className="button button-danger"
                  onClick={() => onDelete(note._id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  )
}

export default NotesList