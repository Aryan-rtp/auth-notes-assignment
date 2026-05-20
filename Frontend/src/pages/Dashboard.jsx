import NoteForm from '../components/NoteForm'
import NotesList from '../components/NotesList'

function Dashboard({
  authUser,
  notes,
  noteForm,
  setNoteForm,
  editingNoteId,
  busy,
  onLogout,
  onSaveNote,
  onEditNote,
  onDeleteNote,
  onCancelEdit,
}) {
  return (
    <div className="app-grid app-grid-dashboard">
      <section className="app-card">
        <div className="dashboard-top">
          <div>
            <h2 className="section-title">Dashboard</h2>
            <p className="paragraph">
              You are logged in. The app fetched the protected home route using the JWT cookie.
            </p>
          </div>

          <button className="button button-dark" onClick={onLogout} disabled={busy}>
            Logout
          </button>
        </div>

        <div className="user-box">
          <p className="user-line">
            <strong>Name:</strong> {authUser?.name || 'N/A'}
          </p>
          <p className="user-line">
            <strong>Email:</strong> {authUser?.email || 'N/A'}
          </p>
          <p className="user-line">
            <strong>Role:</strong> {authUser?.role || 'user'}
          </p>
          <p className="user-line">
            <strong>ID:</strong> {authUser?._id || 'N/A'}
          </p>
        </div>

        <p className="small-note">Notes belong to the logged-in user from the backend session.</p>
      </section>

      <section className="app-card">
        <NoteForm
          noteForm={noteForm}
          setNoteForm={setNoteForm}
          editingNoteId={editingNoteId}
          onSubmit={onSaveNote}
          busy={busy}
          onCancelEdit={onCancelEdit}
        />
      </section>

      <section className="app-card app-card-full">
        <NotesList notes={notes} onEdit={onEditNote} onDelete={onDeleteNote} />
      </section>
    </div>
  )
}

export default Dashboard