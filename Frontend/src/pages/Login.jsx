function Login({ loginForm, setLoginForm, onLogin, busy }) {
  return (
    <form className="app-form" onSubmit={onLogin}>
      <h2 className="section-title">Login</h2>

      <label className="form-label">
        Email
        <input
          type="email"
          className="input"
          value={loginForm.email}
          onChange={(event) => setLoginForm({ ...loginForm, email: event.target.value })}
          placeholder="you@example.com"
          required
        />
      </label>

      <label className="form-label">
        Password
        <input
          type="password"
          className="input"
          value={loginForm.password}
          onChange={(event) => setLoginForm({ ...loginForm, password: event.target.value })}
          placeholder="Your password"
          required
        />
      </label>

      <button className="button button-primary" disabled={busy} type="submit">
        {busy ? 'Please wait...' : 'Login'}
      </button>
    </form>
  )
}

export default Login