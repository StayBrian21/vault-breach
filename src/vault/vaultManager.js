const fs = require('fs');
const crypto = require('crypto');
const { generateSalt, deriveKey, encrypt, decrypt } = require('../crypto/vaultCrypto');
const { CATEGORIAS, VAULT_FILE_PATH } = require('./constants');
const VAULT_PATH = VAULT_FILE_PATH;
const { InvalidPasswordError, EntryNotFoundError, InvalidCategoryError, VaultNotFoundError } = require('./errors');
const path = require('path');


function saveVault(data, masterPassword) {
    const salt = generateSalt();
    const key = deriveKey(masterPassword, salt);

    const jsonText = JSON.stringify(data);
    const encrypted = encrypt(jsonText, key);

    const onDisk = {
        salt: salt.toString('hex'),
        iv: encrypted.iv,
        authTag: encrypted.authTag,
        ciphertext: encrypted.ciphertext,
    };

    fs.mkdirSync(path.dirname(VAULT_PATH), { recursive: true });
    fs.writeFileSync(VAULT_PATH, JSON.stringify(onDisk, null, 2));
}

function createVault(masterPassword) {
    saveVault({ entries: [] }, masterPassword);
}

function vaultExists() {
    return fs.existsSync(VAULT_PATH);
}

function openVault(masterPassword) {
    const fileContent = fs.readFileSync(VAULT_PATH, 'utf8');
    const onDisk = JSON.parse(fileContent);

    const salt = Buffer.from(onDisk.salt, 'hex');
    const key = deriveKey(masterPassword, salt);

    let jsonText;
    try {
        jsonText = decrypt(onDisk, key);
    } catch (err) {
        throw new InvalidPasswordError();
    }

    const data = JSON.parse(jsonText);
    return data;
}

function addEntry(masterPassword, entryInput) {
    if (!CATEGORIAS.includes(entryInput.categoria)) {
        throw new InvalidCategoryError(entryInput.categoria);
    }

    const data = openVault(masterPassword);

    const entry = {
        id: crypto.randomUUID(),
        categoria: entryInput.categoria,
        titulo: entryInput.titulo,
        usuario: entryInput.usuario,
        password: entryInput.password,
        url: entryInput.url || '',
        notas: entryInput.notas || '',
    };

    data.entries.push(entry);
    saveVault(data, masterPassword);

    return entry;
}

function updateEntry(masterPassword, id, updates) {
    const data = openVault(masterPassword);

    const entry = data.entries.find(e => e.id === id);

    if (!entry) {
        throw new EntryNotFoundError(id);
    }

    Object.assign(entry, updates);

    saveVault(data, masterPassword);

    return entry;
}

function deleteEntry(masterPassword, id) {
    const data = openVault(masterPassword);

    const existe = data.entries.some(e => e.id === id);
    if (!existe) {
        throw new EntryNotFoundError(id);
    }

    data.entries = data.entries.filter(e => e.id !== id);

    saveVault(data, masterPassword);
}

module.exports = { createVault, openVault, saveVault, addEntry, updateEntry, deleteEntry, vaultExists };