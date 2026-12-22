import AuthForm from './AuthForm.jsx'

function AuthScreen({ mode }) {
  const isRegister = mode === 'register'
  return (
    <section className={`auth-page${isRegister ? ' auth-register' : ''}`}>
      <div className="auth-art">
        <img
          src={isRegister
            ? 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=1100&q=85'
            : 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1100&q=85'}
          alt=""
        />
        <div className="auth-art-copy">
          <span className="eyebrow">Café Placeholder</span>
          <h1>{isRegister ? 'There’s always room for one more.' : 'The kettle’s on.'}</h1>
          <p>{isRegister ? 'A new favourite corner is just around the bend.' : 'Come in, get cosy, and make yourself at home.'}</p>
        </div>
      </div>
      <div className="auth-panel">
        <AuthForm mode={mode} />
      </div>
    </section>
  )
}

export default AuthScreen
