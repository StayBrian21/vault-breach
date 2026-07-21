# 🔒 Vault — Gestor de Contraseñas Local

Aplicación de escritorio para gestionar contraseñas personales de forma local y cifrada, sin depender de ningún servidor externo ni servicio en la nube. Construida como proyecto de aprendizaje enfocado en criptografía aplicada y arquitectura de aplicaciones de escritorio seguras.

Temática visual inspirada en *Breach* (Twenty One Pilots).

## ✨ Características

- Cifrado real de extremo a extremo con **AES-256-GCM** (cifrado autenticado)
- Derivación de clave con **scrypt** (resistente a ataques de fuerza bruta)
- CRUD completo de contraseñas: crear, ver, editar y eliminar
- Organización por categorías (Educación, Streaming, VideoJuegos, Servicios en el hogar, Personal)
- Auto-bloqueo por inactividad (5 minutos)
- 100% local — los datos nunca salen de tu computadora
- Empaquetado como ejecutable `.exe` para Windows

## 🛠️ Stack técnico

| Capa | Tecnología |
|---|---|
| Cifrado | Node.js `crypto` (scrypt + AES-256-GCM) |
| Backend / persistencia | Node.js, filesystem |
| Escritorio | Electron (proceso main + preload seguro vía `contextBridge`) |
| Interfaz | React + Vite, Context API |
| Empaquetado | electron-builder |

## 🔐 Arquitectura de seguridad

- El proceso *renderer* (React) **no tiene acceso directo a Node ni al filesystem** — `nodeIntegration` está desactivado.
- Toda comunicación entre la interfaz y el sistema de archivos pasa por un puente controlado (`contextBridge` + IPC), exponiendo únicamente las funciones necesarias.
- Cada vault tiene un *salt* único, y cada operación de cifrado genera un *IV* nuevo — nunca se reutilizan.
- GCM verifica la integridad de los datos: cualquier modificación del archivo o contraseña incorrecta es detectada y rechazada.
- El vault cifrado se guarda en la carpeta de datos de usuario del sistema operativo (`%APPDATA%` en Windows), no dentro del propio proyecto.

## 📂 Estructura del proyecto

```password-manager/
├── src/
│ ├── crypto/ # Módulo puro de cifrado (scrypt, AES-256-GCM)
│ ├── vault/ # Lógica de negocio: CRUD, errores, constantes
│ └── main/ # Proceso principal de Electron + preload
├── renderer/ # Interfaz en React + Vite
└── build/ # Recursos de empaquetado (ícono)
```

## 🚀 Desarrollo local

Requiere Node.js instalado. Clona el repositorio e instala las dependencias en ambas carpetas:

```bash
npm install
cd renderer
npm install
cd ..
```

Corre la app en modo desarrollo (con hot-reload). Necesitas dos terminales abiertas:

**Terminal 1** — servidor de React:
```bash
cd renderer
npm run dev
```

**Terminal 2** — Electron:
```bash
npm start
```

## 📦 Generar el ejecutable

```bash
npm run dist
```

Esto compila la interfaz de React y empaqueta todo en un `.exe` portable, ubicado en `dist/`.

## 📝 Notas

Proyecto desarrollado con fines de aprendizaje personal (criptografía aplicada, arquitectura Electron, React con Context API). No auditado para uso en producción crítica.