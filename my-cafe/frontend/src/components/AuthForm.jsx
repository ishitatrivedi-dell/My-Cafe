import { useState } from 'react'
import { Link } from 'react-router-dom'

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  terms: false,
  remember: false,
}

function AuthForm({ mode }) {
  const isRegister = mode === 'register'
  const [values, setValues] = useState(INITIAL_VALUES)
  const [visible, setVisible] = useState({ password: false, confirmPassword: false })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  function updateValue(event) {
    const { name, value, checked, type } = event.target
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setMessage('')
  }

  function validate() {
    const nextErrors = {}
    if (isRegister && !values.fullName.trim()) nextErrors.fullName = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) nextErrors.email = 'Enter a valid email address.'
    if (isRegister && !/^[+\d\s()-]{7,20}$/.test(values.phone.trim())) {
      nextErrors.phone = 'Enter a valid phone number.'
    }
    if (values.password.length < 8) nextErrors.password = 'Use at least 8 characters for your password.'
    if (isRegister && values.confirmPassword !== values.password) {
      nextErrors.confirmPassword = 'Your passwords do not match.'
    }
    if (isRegister && !values.terms) nextErrors.terms = 'Please agree to the terms to continue.'
    return nextErrors
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    setMessage('')
    if (Object.keys(nextErrors).length) return

    setLoading(true)
    window.setTimeout(() => {
      setLoading(false)
      setMessage(isRegister
        ? 'Lovely! Your demo account details are ready. No account has been created.'
        : 'You’re all set for this demo. No sign-in request was sent.')
    }, 650)
  }

  function passwordField(name, label, autoComplete) {
    const shown = visible[name]
    return (
      <div className="form-field">
        <label htmlFor={name}>{label}</label>
        <div className="password-field">
          <input
            id={name}
            name={name}
            type={shown ? 'text' : 'password'}
            value={values[name]}
            onChange={updateValue}
            autoComplete={autoComplete}
            placeholder={isRegister ? 'At least 8 characters' : 'Your password'}
            required
            aria-invalid={Boolean(errors[name])}
            aria-describedby={errors[name] ? `${name}-error` : undefined}
          />
          <button
            className="password-toggle"
            type="button"
            aria-label={`${shown ? 'Hide' : 'Show'} ${label.toLowerCase()}`}
            onClick={() => setVisible((current) => ({ ...current, [name]: !current[name] }))}
          >
            {shown ? 'HIDE' : 'SHOW'}
          </button>
        </div>
        {errors[name] && <p className="form-error" id={`${name}-error`}>{errors[name]}</p>}
      </div>
    )
  }

  return (
    <div className="auth-form-wrap">
      <div className="auth-heading">
        <span className="eyebrow">{isRegister ? 'A seat at our table' : 'Good to have you back'}</span>
        <h2>{isRegister ? 'Come on in.' : 'Welcome back.'}</h2>
        <p>{isRegister ? 'Make yourself at home. It only takes a moment.' : 'Pick up right where the good things left off.'}</p>
      </div>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        {isRegister && (
          <div className="form-field">
            <label htmlFor="fullName">Full name</label>
            <input id="fullName" name="fullName" type="text" value={values.fullName} onChange={updateValue} autoComplete="name" placeholder="How should we call you?" required aria-invalid={Boolean(errors.fullName)} />
            {errors.fullName && <p className="form-error">{errors.fullName}</p>}
          </div>
        )}

        <div className="form-field">
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" value={values.email} onChange={updateValue} autoComplete="email" placeholder="you@example.com" required aria-invalid={Boolean(errors.email)} />
          {errors.email && <p className="form-error">{errors.email}</p>}
        </div>

        {isRegister && (
          <div className="form-field">
            <label htmlFor="phone">Phone number</label>
            <input id="phone" name="phone" type="tel" value={values.phone} onChange={updateValue} autoComplete="tel" placeholder="+91 00000 00000" required aria-invalid={Boolean(errors.phone)} />
            {errors.phone && <p className="form-error">{errors.phone}</p>}
          </div>
        )}

        {passwordField('password', 'Password', isRegister ? 'new-password' : 'current-password')}
        {isRegister && passwordField('confirmPassword', 'Confirm password', 'new-password')}

        {!isRegister ? (
          <div className="form-options">
            <label className="check-label">
              <input type="checkbox" name="remember" checked={values.remember} onChange={updateValue} />
              Remember me
            </label>
            <button type="button" className="form-options-link" onClick={() => setMessage('Password reset is a visual placeholder for this frontend demo.')}>Forgot password?</button>
          </div>
        ) : (
          <div>
            <label className="check-label">
              <input type="checkbox" name="terms" checked={values.terms} onChange={updateValue} aria-invalid={Boolean(errors.terms)} />
              I agree to the <a href="#terms" onClick={(event) => event.preventDefault()}>terms and conditions</a>.
            </label>
            {errors.terms && <p className="form-error">{errors.terms}</p>}
          </div>
        )}

        {message && <p className="auth-message" role="status">{message}</p>}
        <button className="button auth-submit" type="submit" disabled={loading}>
          {loading ? 'One moment…' : isRegister ? 'Create account' : 'Log in'}
          {!loading && <span className="arrow" aria-hidden="true">↗</span>}
        </button>
      </form>

      <p className="auth-switch">
        {isRegister ? 'Already have a little account? ' : 'New around here? '}
        <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Log in' : 'Create one'}</Link>
      </p>
      <p className="auth-disclaimer">Frontend preview only — your details stay in this page and are never sent anywhere.</p>
    </div>
  )
}

export default AuthForm
