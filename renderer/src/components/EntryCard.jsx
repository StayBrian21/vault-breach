import { useState } from 'react'
import { useVault } from '../context/VaultContext.jsx'
import { CATEGORIAS } from '../constants.js'
import './EntryCard.css'

function EntryCard({ entry }) {
    const { updateEntry, deleteEntry } = useVault()
    const [mostrarPassword, setMostrarPassword] = useState(false)
    const [editando, setEditando] = useState(false)
    const [form, setForm] = useState({
        categoria: entry.categoria,
        titulo: entry.titulo,
        usuario: entry.usuario,
        password: entry.password,
        url: entry.url,
    })
    const [error, setError] = useState('')

    function handleChange(e) {
        const { name, value } = e.target
        setForm((prev) => ({ ...prev, [name]: value }))
    }

    async function handleGuardar(e) {
        e.preventDefault()
        setError('')

        try {
            await updateEntry(entry.id, form)
            setEditando(false)
        } catch (err) {
            setError(err.message)
        }
    }

    function handleCancelar() {
        setForm({
            categoria: entry.categoria,
            titulo: entry.titulo,
            usuario: entry.usuario,
            password: entry.password,
            url: entry.url,
        })
        setError('')
        setEditando(false)
    }

    async function handleEliminar() {
        const confirmar = window.confirm(`¿Eliminar "${entry.titulo}"? Esta acción no se puede deshacer.`)
        if (!confirmar) return

        try {
            await deleteEntry(entry.id)
        } catch (err) {
            alert('Error al eliminar: ' + err.message)
        }
    }

    if (editando) {
        return (
            <form className="entry-card" onSubmit={handleGuardar}>
                <select className="entry-form-input" name="categoria" value={form.categoria} onChange={handleChange}>
                    {CATEGORIAS.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>
                <input className="entry-form-input" name="titulo" value={form.titulo} onChange={handleChange} required />
                <input className="entry-form-input" name="usuario" value={form.usuario} onChange={handleChange} required />
                <input className="entry-form-input" name="password" value={form.password} onChange={handleChange} required />
                <input className="entry-form-input" name="url" value={form.url} onChange={handleChange} placeholder="URL (opcional)" />

                <div className="entry-card-actions">
                    <button className="entry-btn" type="submit">Guardar</button>
                    <button className="entry-btn" type="button" onClick={handleCancelar}>Cancelar</button>
                </div>
                {error && <p className="auth-error">{error}</p>}
            </form>
        )
    }

    return (
        <div className="entry-card">
            <span className="entry-card-title">{entry.titulo}</span>
            <div className="entry-card-row">Usuario: {entry.usuario}</div>
            <div className="entry-card-row">
                Contraseña: {mostrarPassword ? entry.password : '••••••••'}
                <button className="entry-btn" onClick={() => setMostrarPassword(!mostrarPassword)}>
                    {mostrarPassword ? 'Ocultar' : 'Mostrar'}
                </button>
            </div>
            {entry.url && <div className="entry-card-row">URL: {entry.url}</div>}

            <div className="entry-card-actions">
                <button className="entry-btn" onClick={() => setEditando(true)}>Editar</button>
                <button className="entry-btn entry-btn-danger" onClick={handleEliminar}>Eliminar</button>
            </div>
        </div>
    )
}

export default EntryCard