import AuthForm from './AuthForm.jsx'
import imageUrls from '../data/imageUrls.js'

function AuthScreen({ mode }) {
  const isRegister = mode === 'register'
  return (
    <section className={`auth-page${isRegister ? ' auth-register' : ''}`}>
      <div className="auth-art">
        <img
          src={isRegister
            ? imageUrls.auth.register
            : imageUrls.hero}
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
