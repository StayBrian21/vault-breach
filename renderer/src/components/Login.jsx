import { useState } from 'react'
import { useVault } from '../context/VaultContext.jsx'
import './AuthScreen.css'

function Login() {
    const { login } = useVault()
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    async function handleSubmit(e) {
        e.preventDefault()
        setError('')

        try {
            await login(password)
        } catch (err) {
            setError(err.message)
        }
    }

    return (
        <div className="auth-screen">
            <form className="auth-card" onSubmit={handleSubmit}>
                <h1>VAULT</h1>
                <input
                    className="auth-input"
                    type="password"
                    placeholder="Contraseña maestra"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoFocus
                />
                <button className="auth-button" type="submit">Abrir vault</button>
                {error && <p className="auth-error">{error}</p>}
            </form>
        </div>
    )
}

export default Login