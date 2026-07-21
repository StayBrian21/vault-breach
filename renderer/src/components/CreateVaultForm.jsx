import { useState } from 'react'
import { useVault } from '../context/VaultContext.jsx'
import './AuthScreen.css'

function CreateVaultForm() {
    const { createVault } = useVault()
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState('')

    async function handleSubmit(e) {
        e.preventDefault()
        setError('')

        if (password !== confirmPassword) {
            setError('Las contraseñas no coinciden.')
            return
        }

        if (password.length < 8) {
            setError('La contraseña maestra debe tener al menos 8 caracteres.')
            return
        }

        try {
            await createVault(password)
        } catch (err) {
            setError(err.message)
        }
    }

    return (
        <div className="auth-screen">
            <form className="auth-card" onSubmit={handleSubmit}>
                <h1>VAULT</h1>
                <p>No existe ningún vault todavía. Crea tu contraseña maestra para empezar.</p>

                <input
                    className="auth-input"
                    type="password"
                    placeholder="Contraseña maestra"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoFocus
                />
                <input
                    className="auth-input"
                    type="password"
                    placeholder="Confirmar contraseña"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                />
                <button className="auth-button" type="submit">Crear vault</button>
                {error && <p className="auth-error">{error}</p>}
            </form>
        </div>
    )
}

export default CreateVaultForm