import { useState } from 'react'
import { useVault } from '../context/VaultContext.jsx'
import { CATEGORIAS } from '../constants.js'
import './EntryCard.css'

const CAMPOS_VACIOS = {
    categoria: CATEGORIAS[0],
    titulo: '',
    usuario: '',
    password: '',
    url: '',
}

function AddEntryForm() {
    const { addEntry } = useVault()
    const [form, setForm] = useState(CAMPOS_VACIOS)
    const [error, setError] = useState('')

    function handleChange(e) {
        const { name, value } = e.target
        setForm((prev) => ({ ...prev, [name]: value }))
    }

    async function handleSubmit(e) {
        e.preventDefault()
        setError('')

        try {
            await addEntry(form)
            setForm(CAMPOS_VACIOS)
        } catch (err) {
            setError(err.message)
        }
    }

    return (
        <form className="add-entry-card" onSubmit={handleSubmit}>
            <h3>Agregar entrada</h3>

            <select className="entry-form-input" name="categoria" value={form.categoria} onChange={handleChange}>
                {CATEGORIAS.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                ))}
            </select>

            <input
                className="entry-form-input"
                name="titulo"
                placeholder="Título (ej. Netflix)"
                value={form.titulo}
                onChange={handleChange}
                required
            />
            <input
                className="entry-form-input"
                name="usuario"
                placeholder="Usuario / correo"
                value={form.usuario}
                onChange={handleChange}
                required
            />
            <input
                className="entry-form-input"
                name="password"
                type="password"
                placeholder="Contraseña"
                value={form.password}
                onChange={handleChange}
                required
            />
            <input
                className="entry-form-input"
                name="url"
                placeholder="URL (opcional)"
                value={form.url}
                onChange={handleChange}
            />

            <button className="add-entry-submit" type="submit">Guardar</button>
            {error && <p className="auth-error">{error}</p>}
        </form>
    )
}

export default AddEntryForm