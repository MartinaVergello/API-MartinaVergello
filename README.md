# API - Libros y Autores

API RESTful para el **Parcial 1 – Aplicaciones Híbridas**.

## Datos del trabajo
- **Nombre y Apellido:** Martina Vergello  
- **Materia:** Aplicaciones Híbridas  
- **Docente:** Jonathan Emanuel Cruz
- **Comisión:** DWM4AP 

## Requisitos
- Node.js 18+
- MongoDB (local en `127.0.0.1:27017`) o Atlas
- Variables de entorno en `.env`

### .env de ejemplo
```
MONGO_URI=mongodb://127.0.0.1:27017/hybrid_api
PORT=3000
JWT_SECRET=un_secreto_fuerte
TOKEN_EXPIRATION=1h
```

## Instalación y ejecución
```bash
npm install
npm run dev    # desarrollo con nodemon
# o
npm start      # producción
```

### Datos de prueba (opcional)
```bash
npm run seed
```

## Endpoints
- **Auth**
  - `POST /api/auth/register` — registro (validado con **express-validator**)
  - `POST /api/auth/login` — devuelve **JWT**
- **Authors**
  - `GET /api/authors` — listar (filtros: `name`, `country`, `limit`, `page`, `sort`)
  - `GET /api/authors/:id` — por ID
  - `POST /api/authors` — crear (**protegido**, requiere `Authorization: Bearer <token>`)
  - `PUT /api/authors/:id` — actualizar (**protegido**)
  - `DELETE /api/authors/:id` — eliminar (**protegido**)
- **Books**
  - `GET /api/books` — listar (búsqueda por `title`; filtros: `genre`, `year`, `authorName`, `limit`, `page`, `sort`)
  - `GET /api/books/:id` — por ID
  - `POST /api/books` — crear (**protegido**)
  - `PUT /api/books/:id` — actualizar (**protegido**)
  - `DELETE /api/books/:id` — eliminar (**protegido**)

### Ejemplos de consulta
```
GET /api/books?genre=Ficción&year=1967
GET /api/books?title=soledad
GET /api/books?authorName=Gabriel
GET /api/books?limit=5&page=2&sort=year
```

### Header para rutas protegidas
```
Authorization: Bearer <TOKEN_JWT>
```

## Estructura
- `public/index.html` — portada HTML con links y **footer** (nombre, materia, docente, comisión)
- `models/` — `user`, `author`, `book`
- `controllers/` — `auth`, `authors`, `books`
- `routes/` — `auth`, `authors`, `books`
- `middleware/auth.js` — verifica JWT
- `middleware/validators.js` — validaciones con **express-validator**
- `config/db.js` — conexión a MongoDB

## Cumplimiento de consigna
- Página principal HTML con links y footer ✔
- Rutas mínimas (libros y autores) ✔
- Funcionalidades: listar, obtener por ID, crear, actualizar, eliminar ✔
- **≥ 2 filtros** y **búsqueda por nombre** (books: `genre`, `year`, `title`, `authorName`; authors: `name`, `country`) ✔
- Autenticación con JWT ✔
- Validaciones con `express-validator` ✔
- División por capas (models/controllers/routes/middleware) ✔

---

> Para el docente/comisión, editar **public/index.html** y este `README.md` (buscar `completar`).

