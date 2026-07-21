class InvalidPasswordError extends Error {
    constructor() {
        super('Contraseña maestra incorrecta.');
        this.name = 'InvalidPasswordError';
    }
}

class EntryNotFoundError extends Error {
    constructor(id) {
        super(`No se encontró ninguna entrada con id: ${id}`);
        this.name = 'EntryNotFoundError';
    }
}

class InvalidCategoryError extends Error {
    constructor(categoria) {
        super(`Categoría inválida: "${categoria}"`);
        this.name = 'InvalidCategoryError';
    }
}

class VaultNotFoundError extends Error {
    constructor() {
        super('No existe ningún vault. Crea uno primero.');
        this.name = 'VaultNotFoundError';
    }
}

module.exports = { InvalidPasswordError, EntryNotFoundError, InvalidCategoryError, VaultNotFoundError };