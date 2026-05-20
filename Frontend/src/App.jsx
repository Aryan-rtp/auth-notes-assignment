import { useEffect, useState } from 'react'
import api from './services/api'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Message from './components/Message'
import './styles/app.css'

const emptyRegisterForm = {
  name: '',
  email: '',
  password: '',
}

const emptyLoginForm = {
  email: '',
  password: '',
}

const emptyNoteForm = {
  title: '',
  content: '',
}

function App() {
  const [screen, setScreen] = useState('login')
  const [loading, setLoading] = useState(true)
  const [authUser, setAuthUser] = useState(null)
  const [notes, setNotes] = useState([])
  const [message, setMessage] = useState({ type: '', text: '' })
  const [registerForm, setRegisterForm] = useState(emptyRegisterForm)
  const [loginForm, setLoginForm] = useState(emptyLoginForm)
  const [noteForm, setNoteForm] = useState(emptyNoteForm)
  const [editingNoteId, setEditingNoteId] = useState(null)
  const [busy, setBusy] = useState(false)

  // The app checks the cookie on load so the dashboard opens automatically if the user is already logged in.
  useEffect(() => {
    checkSession()
  }, [])

  const showMessage = (type, text) => {
    setMessage({ type, text })
  }

  const clearAuthForms = () => {
    setRegisterForm(emptyRegisterForm)
    setLoginForm(emptyLoginForm)
  }

  const clearNoteForm = () => {
    setNoteForm(emptyNoteForm)
    setEditingNoteId(null)
  }

  const checkSession = async () => {
    try {
      const response = await api.get('/home')
      setAuthUser(response.data.user)
      await loadNotes()
    } catch {
      setAuthUser(null)
      setNotes([])
    } finally {
      setLoading(false)
    }
  }

  const loadNotes = async () => {
    try {
      const response = await api.get('/v1/notes')
      setNotes(response.data)
    } catch (error) {
      showMessage('error', error.response?.data?.message || 'Could not load notes')
    }
  }

  const handleRegister = async (event) => {
    event.preventDefault()
    setBusy(true)
    setMessage({ type: '', text: '' })

    try {
      const response = await api.post('/auth/register', registerForm)
      showMessage('success', response.data.message || 'Registration successful')
      clearAuthForms()
      await checkSession()
    } catch (error) {
      showMessage('error', error.response?.data?.message || 'Registration failed')
    } finally {
      setBusy(false)
    }
  }

  const handleLogin = async (event) => {
    event.preventDefault()
    setBusy(true)
    setMessage({ type: '', text: '' })

    try {
      const response = await api.post('/auth/login', loginForm)
      showMessage('success', response.data.message || 'Login successful')
      clearAuthForms()
      await checkSession()
    } catch (error) {
      showMessage('error', error.response?.data?.message || 'Login failed')
    } finally {
      setBusy(false)
    }
  }

  const handleLogout = async () => {
    setBusy(true)

    try {
      const response = await api.get('/auth/logout')
      showMessage('success', response.data.message || 'Logged out')
      setAuthUser(null)
      setNotes([])
      setScreen('login')
      clearAuthForms()
      clearNoteForm()
    } catch (error) {
      showMessage('error', error.response?.data?.message || 'Logout failed')
    } finally {
      setBusy(false)
    }
  }

  // One form handles both create and update so the UI stays easy to follow.
  const handleSaveNote = async (event) => {
    event.preventDefault()
    setBusy(true)
    setMessage({ type: '', text: '' })

    try {
      if (editingNoteId) {
        const response = await api.put(`/v1/notes/${editingNoteId}`, noteForm)
        showMessage('success', response.data.message || 'Note updated')
      } else {
        const response = await api.post('/v1/notes/create', noteForm)
        showMessage('success', response.data.message || 'Note created')
      }

      clearNoteForm()
      await loadNotes()
    } catch (error) {
      showMessage('error', error.response?.data?.message || 'Could not save note')
    } finally {
      setBusy(false)
    }
  }

  const handleEditNote = (note) => {
    setEditingNoteId(note._id)
    setNoteForm({
      title: note.title || '',
      content: note.content || '',
    })
    showMessage('success', 'Editing note now')
  }

  const handleDeleteNote = async (noteId) => {
    const shouldDelete = window.confirm('Delete this note?')
    if (!shouldDelete) return

    setBusy(true)
    setMessage({ type: '', text: '' })

    try {
      const response = await api.delete(`/v1/notes/${noteId}`)
      showMessage('success', response.data.message || 'Note deleted')
      await loadNotes()
    } catch (error) {
      showMessage('error', error.response?.data?.message || 'Could not delete note')
    } finally {
      setBusy(false)
    }
  }

  if (loading) {
    return <div className="center-card">Loading...</div>
  }

  const isAuthenticated = Boolean(authUser)

  return (
    <div className="app-page">
      <div className="app-shell">
        <header className="app-header">
          <div>
            <p className="app-kicker">Internship Project</p>
            <h1 className="app-title">Simple Notes App</h1>
            <p className="app-subtitle">
              Register, log in, and manage notes with your existing backend.
            </p>
          </div>

          {isAuthenticated && (
            <button className="button button-dark" onClick={handleLogout} disabled={busy}>
              Logout
            </button>
          )}
        </header>

        <Message message={message} />

        {!isAuthenticated ? (
          <div className="app-grid app-grid-auth">
            <section className="app-card">
              <h2 className="section-title">Welcome</h2>
              <p className="paragraph">
                This frontend uses the current backend routes without changing any server logic.
                Login and registration are separate, and the dashboard loads protected data with
                the JWT cookie.
              </p>
              <ul className="simple-list">
                <li>Simple React state only</li>
                <li>Axios with cookies enabled</li>
                <li>Basic notes CRUD UI</li>
              </ul>
            </section>

            <section className="app-card">
              <div className="tab-row">
                <button
                  type="button"
                  className={screen === 'login' ? 'tab-button tab-button-active' : 'tab-button'}
                  onClick={() => setScreen('login')}
                >
                  Login
                </button>
                <button
                  type="button"
                  className={screen === 'register' ? 'tab-button tab-button-active' : 'tab-button'}
                  onClick={() => setScreen('register')}
                >
                  Register
                </button>
              </div>

              {screen === 'register' ? (
                <Register
                  registerForm={registerForm}
                  setRegisterForm={setRegisterForm}
                  onRegister={handleRegister}
                  busy={busy}
                />
              ) : (
                <Login
                  loginForm={loginForm}
                  setLoginForm={setLoginForm}
                  onLogin={handleLogin}
                  busy={busy}
                />
              )}
            </section>
          </div>
        ) : (
          <Dashboard
            authUser={authUser}
            notes={notes}
            noteForm={noteForm}
            setNoteForm={setNoteForm}
            editingNoteId={editingNoteId}
            busy={busy}
            onLogout={handleLogout}
            onSaveNote={handleSaveNote}
            onEditNote={handleEditNote}
            onDeleteNote={handleDeleteNote}
            onCancelEdit={clearNoteForm}
          />
        )}
      </div>
    </div>
  )
}

export default App