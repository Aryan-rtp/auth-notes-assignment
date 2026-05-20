function NoteForm({ noteForm, setNoteForm, editingNoteId, onSubmit, busy, onCancelEdit }) {
  return (
    <form className="app-form" onSubmit={onSubmit}>
      <h2 className="section-title">{editingNoteId ? 'Update Note' : 'Create Note'}</h2>

      <label className="form-label">
        Title
        <input
          className="input"
          value={noteForm.title}
          onChange={(event) => setNoteForm({ ...noteForm, title: event.target.value })}
          placeholder="Note title"
          required
        />
      </label>

      <label className="form-label">
        Content
        <textarea
          className="input input-textarea"
          value={noteForm.content}
          onChange={(event) => setNoteForm({ ...noteForm, content: event.target.value })}
          placeholder="Write your note here"
          required
        />
      </label>

      <div className="button-row">
        <button className="button button-primary" disabled={busy} type="submit">
          {busy ? 'Saving...' : editingNoteId ? 'Update note' : 'Create note'}
        </button>

        {editingNoteId && (
          <button type="button" className="button button-secondary" onClick={onCancelEdit}>
            Cancel edit
          </button>
        )}
      </div>
    </form>
  )
}

export default NoteForm