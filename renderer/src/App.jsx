import { useVault } from './context/VaultContext.jsx'
import Login from './components/Login.jsx'
import CreateVaultForm from './components/CreateVaultForm.jsx'
import EntryList from './components/EntryList.jsx'
import AddEntryForm from './components/AddEntryForm.jsx'
import './App.css'

function App() {
  const { isUnlocked, vaultData, vaultExists, logout } = useVault()

  if (vaultExists === null) {
    return <p>Cargando...</p>
  }

  if (vaultExists === false) {
    return <CreateVaultForm />
  }

  if (!isUnlocked) {
    return <Login />
  }

  return (
    <div className="app-container">
      <div className="app-header">
        <h1>VAULT</h1>
        <button className="logout-button" onClick={logout}>Cerrar sesión</button>
      </div>
      <AddEntryForm />
      <EntryList entries={vaultData.entries} />
    </div>
  )
}

export default App