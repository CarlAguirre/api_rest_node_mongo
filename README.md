# API REST CRUD - Gestión de Productos

API REST completa para gestionar productos utilizando Node.js, Express y MongoDB.

## 🚀 Tecnologías

- **Node.js** - Entorno de ejecución para JavaScript
- **Express** - Framework web para Node.js
- **MongoDB** - Base de datos NoSQL
- **Mongoose** - ODM para MongoDB
- **Docker** - Contenedorización de MongoDB
- **dotenv** - Gestión de variables de entorno

## 📋 Requisitos Previos

- Node.js (v14 o superior)
- Docker y Docker Compose
- npm o yarn

## 🔧 Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/CarlAguirre/api_rest_node_mongo.git
cd PROYECTO-NODE-CRUD
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**

Crear un archivo `.env` basado en `.env.Template`:
```env
PORT=3000

# MongoDB
MONGO_USER=admin
MONGO_PASSWORD=tu_password_seguro
MONGO_DB_NAME=products
MOGO_URL=mongodb://admin:tu_password_seguro@localhost:27017
```

4. **Iniciar MongoDB con Docker**
```bash
docker compose up -d
```

5. **Iniciar el servidor**

Para desarrollo:
```bash
npm run dev
```

Para producción:
```bash
npm start
```

El servidor estará disponible en `http://localhost:3000`

## 📚 Endpoints de la API

### Productos

#### Obtener todos los productos
```http
GET /products
```

**Respuesta exitosa (200):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "nombre": "Laptop HP",
    "precio": 15000,
    "stock": 10,
    "categoria": "Electrónica",
    "marca": "HP",
    "fechaAlta": "2026-01-06T00:00:00.000Z",
    "createdAt": "2026-01-06T10:30:00.000Z",
    "updatedAt": "2026-01-06T10:30:00.000Z"
  }
]
```

#### Crear un nuevo producto
```http
POST /products
Content-Type: application/json
```

**Body:**
```json
{
  "nombre": "Laptop HP",
  "precio": 15000,
  "stock": 10,
  "categoria": "Electrónica",
  "marca": "HP"
}
```

**Respuesta exitosa (201):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "nombre": "Laptop HP",
  "precio": 15000,
  "stock": 10,
  "categoria": "Electrónica",
  "marca": "HP",
  "fechaAlta": "2026-01-06T00:00:00.000Z",
  "createdAt": "2026-01-06T10:30:00.000Z",
  "updatedAt": "2026-01-06T10:30:00.000Z"
}
```

#### Obtener un producto por ID
```http
GET /products/:id
```

**Respuesta exitosa (200):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "nombre": "Laptop HP",
  "precio": 15000,
  "stock": 10,
  "categoria": "Electrónica",
  "marca": "HP",
  "fechaAlta": "2026-01-06T00:00:00.000Z"
}
```

#### Actualizar un producto (completo)
```http
PUT /products/:id
Content-Type: application/json
```

**Body:**
```json
{
  "nombre": "Laptop HP Actualizada",
  "precio": 14500,
  "stock": 8,
  "categoria": "Electrónica",
  "marca": "HP"
}
```

#### Actualizar un producto (parcial)
```http
PATCH /products/:id
Content-Type: application/json
```

**Body:**
```json
{
  "precio": 14000,
  "stock": 15
}
```

**Nota:** PATCH requiere al menos un campo para actualizar.

#### Eliminar un producto
```http
DELETE /products/:id
```

**Respuesta exitosa (200):**
```json
{
  "message": "Producto eliminado"
}
```

## 📁 Estructura del Proyecto

```
PROYECTO-NODE-CRUD/
├── src/
│   ├── app.js                 # Configuración principal de Express
│   ├── models/
│   │   └── products.model.js  # Modelo de datos de Producto
│   └── routes/
│       └── products.routes.js # Rutas de la API
├── mongo/                      # Volumen de datos de MongoDB
├── .env                        # Variables de entorno (no incluir en git)
├── .env.Template              # Plantilla de variables de entorno
├── .gitignore
├── docker-compose.yml         # Configuración de Docker
├── package.json
└── README.md
```

## 🗃️ Modelo de Datos

### Producto

| Campo      | Tipo   | Requerido | Descripción                    |
|------------|--------|-----------|--------------------------------|
| nombre     | String | Sí        | Nombre del producto            |
| precio     | Number | Sí        | Precio (no puede ser negativo) |
| stock      | Number | Sí        | Stock disponible (default: 0)  |
| categoria  | String | Sí        | Categoría del producto         |
| marca      | String | Sí        | Marca del producto             |
| fechaAlta  | Date   | No        | Fecha de alta (default: now)   |
| createdAt  | Date   | Auto      | Fecha de creación (timestamp)  |
| updatedAt  | Date   | Auto      | Fecha de actualización         |

## 🛠️ Scripts Disponibles

- `npm start` - Inicia el servidor en modo producción
- `npm run dev` - Inicia el servidor en modo desarrollo con nodemon

## 🐳 Docker

El proyecto incluye un archivo `docker-compose.yml` para levantar MongoDB:

```bash
# Iniciar contenedor
docker compose up -d

# Detener contenedor
docker compose down

# Ver logs
docker compose logs -f mongo-db
```

## ⚠️ Manejo de Errores

La API devuelve los siguientes códigos de estado HTTP:

- `200` - Operación exitosa
- `201` - Recurso creado exitosamente
- `204` - Sin contenido (no hay productos)
- `400` - Solicitud incorrecta (validación fallida)
- `404` - Recurso no encontrado
- `500` - Error interno del servidor

## 📝 Validaciones

El modelo incluye validaciones automáticas:
- Todos los campos principales son obligatorios
- El precio y stock no pueden ser negativos
- Los campos de texto tienen trim automático
- Validación de ID de MongoDB (formato válido)

## 👨‍💻 Autor

**Carlos A. Aguirre**

## 📄 Licencia

ISC
