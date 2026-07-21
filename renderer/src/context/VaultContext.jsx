import { createContext, useContext, useState, useEffect, useRef } from 'react'

const VaultContext = createContext(null)

export function VaultProvider({ children }) {
    const [masterPassword, setMasterPassword] = useState(null)
    const [vaultData, setVaultData] = useState(null)
    const [vaultExists, setVaultExists] = useState(null)

    const isUnlocked = masterPassword !== null

    const timeoutRef = useRef(null)
    const TIEMPO_INACTIVIDAD = 5 * 60 * 1000 // 5 minutos, en milisegundos

    useEffect(() => {
        window.vaultAPI.vaultExists().then(setVaultExists)
    }, [])

    useEffect(() => {
        if (!isUnlocked) return

        function reiniciarTimer() {
            clearTimeout(timeoutRef.current)
            timeoutRef.current = setTimeout(() => {
                logout()
            }, TIEMPO_INACTIVIDAD)
        }

        reiniciarTimer()

        window.addEventListener('mousemove', reiniciarTimer)
        window.addEventListener('keydown', reiniciarTimer)

        return () => {
            clearTimeout(timeoutRef.current)
            window.removeEventListener('mousemove', reiniciarTimer)
            window.removeEventListener('keydown', reiniciarTimer)
        }
    }, [isUnlocked])

    async function login(password) {
        const data = await window.vaultAPI.openVault(password)
        setMasterPassword(password)
        setVaultData(data)
    }

    function logout() {
        setMasterPassword(null)
        setVaultData(null)
    }

    async function createVault(password) {
        await window.vaultAPI.createVault(password)
        setVaultExists(true)
        await login(password)
    }

    async function addEntry(entryInput) {
        await window.vaultAPI.addEntry(masterPassword, entryInput)
        const data = await window.vaultAPI.openVault(masterPassword)
        setVaultData(data)
    }

    async function updateEntry(id, updates) {
        await window.vaultAPI.updateEntry(masterPassword, id, updates)
        const data = await window.vaultAPI.openVault(masterPassword)
        setVaultData(data)
    }

    async function deleteEntry(id) {
        await window.vaultAPI.deleteEntry(masterPassword, id)
        const data = await window.vaultAPI.openVault(masterPassword)
        setVaultData(data)
    }


    const value = {
        isUnlocked,
        vaultData,
        vaultExists,
        login,
        logout,
        createVault,
        addEntry,
        updateEntry,
        deleteEntry,
    }

    return <VaultContext.Provider value={value}>{children}</VaultContext.Provider>
}

export function useVault() {
    return useContext(VaultContext)
}