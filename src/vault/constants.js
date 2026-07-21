const path = require('path');
const { app } = require('electron');

const CATEGORIAS = ['Educación', 'Streaming', 'VideoJuegos', 'Servicios en el hogar', 'Personal'];

const userDataPath = app.getPath('userData');
const VAULT_FILE_PATH = path.join(userDataPath, 'vault.json');

module.exports = { CATEGORIAS, VAULT_FILE_PATH };