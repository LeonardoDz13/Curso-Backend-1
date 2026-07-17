# Sistema Backend de Turnos y Reservas

Este es el proyecto base inicial para el Sistema de Turnos y Reservas de la academia, desarrollado utilizando Node.js v24 con soporte nativo para módulos ECMAScript (ESM) y gestión segura de variables de entorno mediante `dotenv`.

## Requisitos Previos

- Node.js (versión 20 o superior recomendada, desarrollado en v24)
- `pnpm` instalado en tu máquina

## Instalación

1. Clona el repositorio o ingresa a la carpeta del proyecto:
   ```bash
   cd demos/02_backend_turnos
   ```
2. Instala las dependencias necesarias:
   ```bash
   pnpm install
   ```

## Configuración del Entorno

1. Copia el archivo `.env.example` para crear tu configuración local:
   ```bash
   cp .env.example .env
   ```
2. Define los valores de las variables en tu archivo `.env`:
   ```env
   PORT=8080
   NODE_ENV=development
   ```

> [!WARNING]
> Nunca expongas tu archivo `.env` en repositorios públicos. Está configurado en `.gitignore` por defecto.

## Ejecución

- **Modo Producción:**
  ```bash
  pnpm start
  ```
- **Modo Desarrollo (con auto-recarga al editar archivos):**
  ```bash
  pnpm run dev
  ```

## Estructura del Recurso "Services"

Cada servicio dentro de la base de datos local `services.json` tiene el siguiente esquema de datos:

```json
  {
    "id": 1,
    "name": "Turno Psicologa Martinez",
    "description": "Sesion de una hora",
    "duration": 60,
    "price": 1500,
    "category": "Psicologia",
    "available": true
  },
```

## Uso del ServiceManager

El gestor `ServiceManager` permite realizar las siguientes operaciones CRUD asíncronas:

```javascript
import { ServiceManager } from './src/managers/ServiceManager.js';

const manager = new ServiceManager();

// 1. Listar todos los servicios
const servicios = await manager.getServices();

// 2. Obtener un servicio por ID
const servicio = await manager.getServiceById(1);

// 3. Crear un nuevo servicio
const nuevo = await manager.addService({
  name: "Masaje Relajante",
  description: "Masaje descontracturante corporal de 50 minutos",
  duration: 50,
  price: 2500,
  category: "Masajes",
  available: true
});

// 4. Actualizar un servicio
const actualizado = await manager.updateService(1, { price: 1800 });

// 5. Eliminar un servicio
const eliminado = await manager.deleteService(2);
```
