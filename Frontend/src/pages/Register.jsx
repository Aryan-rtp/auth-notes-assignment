function Register({ registerForm, setRegisterForm, onRegister, busy }) {
  return (
    <form className="app-form" onSubmit={onRegister}>
      <h2 className="section-title">Register</h2>

      <label className="form-label">
        Name
        <input
          className="input"
          value={registerForm.name}
          onChange={(event) => setRegisterForm({ ...registerForm, name: event.target.value })}
          placeholder="Your name"
          required
        />
      </label>

      <label className="form-label">
        Email
        <input
          type="email"
          className="input"
          value={registerForm.email}
          onChange={(event) => setRegisterForm({ ...registerForm, email: event.target.value })}
          placeholder="you@example.com"
          required
        />
      </label>

      <label className="form-label">
        Password
        <input
          type="password"
          className="input"
          value={registerForm.password}
          onChange={(event) => setRegisterForm({ ...registerForm, password: event.target.value })}
          placeholder="Create a password"
          required
        />
      </label>

      <button className="button button-primary" disabled={busy} type="submit">
        {busy ? 'Please wait...' : 'Create account'}
      </button>
    </form>
  )
}

export default Register