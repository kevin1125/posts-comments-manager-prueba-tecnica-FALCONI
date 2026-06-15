# Posts Comments Manager

Aplicación web desarrollada con NestJS, Angular y MongoDB para la gestión de publicaciones y comentarios.

## Tecnologías Utilizadas

### Backend

* NestJS
* MongoDB
* Mongoose
* Class Validator
* TypeScript

### Frontend

* Angular
* RxJS
* Signals
* Bootstrap
* TypeScript

---

## Estructura del Proyecto

```text
posts-comments-manager/
│
├── backend/
│
├── frontend/
│
└── README.md
```

---

# Ejecución del Backend

Ingresar a la carpeta backend:

```bash
cd backend
```

Instalar dependencias:

```bash
npm install
```

Configurar variables de entorno en el archivo `.env`:

```env
MONGODB_URI=mongodb://localhost:27017/postsdb
```

Ejecutar servidor:

```bash
npm run start:dev
```

El backend estará disponible en:

```text
http://localhost:3000
```

---

# Ejecución del Frontend

Ingresar a la carpeta frontend:

```bash
cd frontend
```

Instalar dependencias:

```bash
npm install
```

Ejecutar aplicación:

```bash
ng serve
```

La aplicación estará disponible en:

```text
http://localhost:4200
```

---

# Funcionalidades

## Gestión de Posts

* Crear Post
* Listar Posts
* Editar Post
* Eliminar Post
* Búsqueda de Posts
* Creación masiva de Posts

## Gestión de Comentarios

* Crear Comentarios
* Listar Comentarios por Post
* Eliminar Comentarios

---

# Características Implementadas

### Backend

* Arquitectura modular con NestJS
* DTOs y validaciones
* ValidationPipe global
* Global Exception Filter
* MongoDB con Mongoose
* API REST

### Frontend

* Angular
* Signals
* Formularios Reactivos
* HttpClient
* Bootstrap
* Consumo de API REST

---

# Autor

Kevin Falconi
Ingeniero de Software
