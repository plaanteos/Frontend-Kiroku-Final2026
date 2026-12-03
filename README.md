<p align="center">
  <img src="./public/kiroku_logo.png" width="120" alt="Kiroku Logo" style="border-radius: 24px;">
</p>

# Kiroku — Frontend

> **Plataforma web de seguimiento y reseñas de anime.**  
> Cátedra: **Programación III** — INSPT  
> Comisión: **3-601 TM** | Grupo: **LOTUS**  
> Backend desplegado en Render: [https://backend-grupo-lotus.onrender.com](https://backend-grupo-lotus.onrender.com)  
> 
> 📄 **Documentación Técnica Oficial:** [docs/DOCUMENTACION_TECNICA_FRONTEND.md](docs/DOCUMENTACION_TECNICA_FRONTEND.md)  
> 🎓 **Guía de Estudio para Defensa Oral:** [docs/GUIA_ESTUDIO_DEFENSA.md](docs/GUIA_ESTUDIO_DEFENSA.md)  

---

## 📖 Descripción del Proyecto

**Kiroku** (*記録* — registro / memoria) es una aplicación web interactiva desarrollada con **React, Vite y Tailwind CSS** que permite a los usuarios llevar un registro organizado de sus series de anime, marcar su progreso capítulo a capítulo, calificar títulos, publicar reseñas comunitarias y consultar métricas analíticas calculadas por MongoDB.

El frontend consume de forma completa los servicios proporcionados por la **API REST independiente desarrollada en el repositorio de backend**, manejando autenticación stateless mediante **JWT**, control de acceso basado en roles (**STD** y **ADMIN**) y diseño **100% responsive**.

---

## 🛠️ Tecnologías y Librerías Utilizadas

A continuación se detalla cada una de las librerías que integran el proyecto y su propósito específico (según consigna de evaluación):

### Dependencias de Producción (`dependencies`):
* **`react` (^18.3.1):** Biblioteca núcleo para la construcción de la SPA (Single Page Application) mediante componentes declarativos, gestión de estado con hooks (`useState`, `useEffect`) y reconciliación de DOM virtual.
* **`react-dom` (^18.3.1):** Provee el paquete de renderizado para conectar los componentes de React con el Document Object Model (DOM) del navegador mediante `createRoot`.
* **`lucide-react` (^1.16.0):** Conjunto integral de iconografía vectorial SVG modular, accesible y optimizada por tree-shaking para representar acciones interactivas (búsqueda, estrellas, filtros, sesión, alertas, navegación).

### Dependencias de Desarrollo y Compilación (`devDependencies`):
* **`vite` (^6.0.7):** Bundler y servidor de desarrollo moderno que aprovecha ES Modules nativos para brindar recarga rápida en caliente (HMR - Hot Module Replacement) y compilación optimizada para producción con Rollup.
* **`@vitejs/plugin-react` (^4.3.4):** Plugin oficial de Vite que habilita Fast Refresh y transformación eficiente de código JSX mediante Babel.
* **`tailwindcss` (^3.4.17):** Framework de estilos utilitarios (utility-first) utilizado para diseñar una interfaz cinematográfica oscura, coherente y 100% responsive (móvil, tablet y escritorio).
* **`postcss` (^8.4.49):** Herramienta que procesa y transforma los estilos CSS modernos utilizando plugins.
* **`autoprefixer` (^10.4.20):** Plugin de PostCSS que añade automáticamente prefijos propietarios de proveedores (`-webkit-`, etc.) para asegurar compatibilidad cross-browser.

---

## 💻 Requisitos de Software Necesario

Para poder instalar, ejecutar y compilar este proyecto se requiere contar previamente con:
* **Node.js:** Versión `18.0.0` o superior (se recomienda versión LTS activa `20.x` o `22.x`).
* **npm:** Versión `9.0.0` o superior (incluido automáticamente con Node.js).
* **Navegador Web Moderno:** Chrome, Firefox, Edge, Safari o cualquier navegador con soporte nativo de ES6+.

---

## 🚀 Instalación y Puesta en Marcha

### 1. Clonar el repositorio
```bash
git clone https://github.com/imsteffy/frontend-grupo-LOTUS.git
cd frontend-grupo-LOTUS
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar variables de entorno
Crea un archivo `.env` en la raíz del proyecto (puedes basarte en `.env.example`):
```env
# Conexión directa a la API REST de Kiroku desplegada en Render:
VITE_API_URL=https://backend-grupo-lotus.onrender.com/api

# O para desarrollo local contra tu servidor Express / Node:
# VITE_API_URL=http://localhost:3000/api
```

### 4. Modos de Ejecución

* **Modo Desarrollo (con HMR y acceso en red local):**
  ```bash
  npm run dev
  ```
  Inicia el servidor local en `http://localhost:5173`. Gracias al flag `--host` configurado en Vite, también muestra la IP de tu red para probar el comportamiento responsive directamente desde un teléfono móvil.

* **Modo Compilación para Producción:**
  ```bash
  npm run build
  ```
  Genera la carpeta optimizada y minificada `dist/` con todos los activos estáticos listos para desplegar.

* **Modo Vista Previa de Producción:**
  ```bash
  npm run preview
  ```
  Sirve localmente el bundle generado en `dist/` para validar el rendimiento y las rutas antes de subir a hosting.

---

## 🧩 Estructura del Proyecto y Responsabilidad de Carpetas

El árbol de directorios está organizado siguiendo el principio de separación de responsabilidades y modularidad:

```text
frontend-grupo-LOTUS/
├── docs/                         # Documentación técnica, académica y guías de defensa
│   ├── GUIA_ESTUDIO_DEFENSA.md   # Guía exhaustiva de conceptos, arquitectura y preguntas de examen
│   └── PROPUESTA.md              # Propuesta inicial del proyecto y alcance
├── public/                       # Activos estáticos públicos servidos directamente por el servidor
│   ├── favicon.png               # Ícono de pestaña del navegador
│   ├── kiroku_logo.png           # Logotipo oficial de la plataforma
│   ├── 404-sasuke.gif            # Animación temática para la vista 404
│   └── _redirects                # Regla de reescritura SPA para Netlify / Render Static Sites
├── src/                          # Código fuente modular de la aplicación React
│   ├── components/               # Componentes reutilizables organizados por dominio
│   │   ├── layout/               # Elementos estructurales y marca (Navbar, Sidebar, Footer, BrandLogo)
│   │   ├── common/               # Modal, avatar, insignia, estrella, botón de actualización y otros
│   │   ├── anime/                # Portada, género, ranking y ficha técnica de series
│   │   └── admin/                # Cabecera, pestañas y modales de gestión
│   ├── views/                    # Vistas principales de la SPA (rutas de la aplicación)
│   │   ├── CatalogView.jsx       # Catálogo oficial de animes, filtros combinados y paginador
│   │   ├── LibraryView.jsx       # Biblioteca personal, tabs por estado y botón +1 capítulo
│   │   ├── ReviewsView.jsx       # Muro de reseñas comunitarias, calificación 1-10 y spoilers
│   │   ├── DashboardView.jsx     # Analítica de MongoDB: horas vistas, estados y rankings
│   │   ├── ProfileView.jsx       # Autenticación (Login / Registro) y edición de perfil
│   │   ├── AdminView.jsx         # Consola de administración (Series, Géneros y Usuarios)
│   │   └── NotFoundView.jsx      # Pantalla 404 para URLs no reconocidas
│   ├── services/
│   │   └── api.js                # Cliente HTTP centralizado (fetch, JWT Bearer y manejo de 401)
│   ├── hooks/                    # Lógica de navegación, sesión, biblioteca y administración
│   ├── utils/                    # Funciones compartidas de búsqueda y autores de reseñas
│   ├── App.jsx                   # Orquestador liviano de rutas, modal y estado global
│   ├── main.jsx                  # Punto de entrada de React 18 (renderizado en #root)
│   └── index.css                 # Importación de Tailwind CSS y tipografía Plus Jakarta Sans
├── index.html                    # Documento HTML base de la SPA (Single Page Application)
├── package.json                  # Manifiesto del proyecto, dependencias y scripts de ejecución
├── postcss.config.js             # Configuración de PostCSS y Autoprefixer
├── tailwind.config.js            # Configuración de Tailwind CSS (colores oscuros y fuentes)
├── vercel.json                   # Reglas de reescritura para despliegue en Vercel
├── vite.config.js                # Configuración de Vite y del plugin de React
└── README.md                     # Documentación técnica completa del proyecto
```

### Reutilización de componentes y lógica

`App.jsx` utiliza los hooks de `src/hooks` una sola vez y pasa los datos y acciones a las vistas. Esto mantiene compartidos la sesión y la biblioteca, en lugar de crear una copia de su estado en cada pantalla.

### Cambios visuales rápidos

En `src/index.css`, dentro de `:root`, están los valores compartidos. Cada color se escribe como tres números RGB separados por espacios:

| Variable | Qué modifica | Ejemplo |
| --- | --- | --- |
| `--fondo-pagina` | Fondo principal de la aplicación | `30 41 59` |
| `--fondo-superficie` | Fondo habitual de tarjetas y paneles | `30 41 59` |
| `--fondo-admin` | Fondo de los paneles de administración | `30 41 59` |
| `--fondo-profundo` | Fondo oscuro de campos, menú lateral y otras zonas | `15 23 42` |
| `--brillo-azul` y `--brillo-celeste` | Colores de los brillos suaves sobre el fondo principal | `59 130 246` |
| `--portada-ajuste` | Cómo se adapta la imagen de portada al espacio disponible | `contain` muestra la imagen completa; `cover` recorta para llenar el espacio |
| `--rating-star-color` | Color compartido de las estrellas y los números de puntuación | `silver` |

Por ejemplo, cambiar `--fondo-pagina: 15 23 42;` por `--fondo-pagina: 30 41 59;` modifica el fondo sin editar las vistas. Las clases de Tailwind `bg-fondo`, `bg-superficie`, `bg-superficie-admin` y `bg-profundo` usan esos valores. Los botones, estados, acentos y bordes tienen colores propios y no cambian con estas variables.

Las portadas del catálogo, ficha, biblioteca, ranking y administración usan `AnimeCover`. El tamaño y la forma de cada presentación permanecen definidos en la vista correspondiente; `--portada-ajuste` controla el encuadre de todas ellas. Los avatares, el logo y la imagen 404 son imágenes diferentes y no usan ese ajuste.

`RatingDisplay` reúne el número y la estrella: cambiar `--rating-star-color` en `src/index.css` modifica ambos a la vez. `RatingStar` también se utiliza para la estrella sin número del título de ranking. Las opciones del selector nativo utilizan la constante de texto `RATING_STAR` y heredan el color del selector, ya que no admiten estilos separados para la estrella.

Otros componentes reutilizables:

- `AnimeCard` reúne la portada, puntuación, géneros y acciones de cada resultado del catálogo. `AnimeCover` muestra la portada y gestiona errores de carga.
- `RatingDisplay` comparte la estrella y el número; `Button` centraliza los colores de las variantes `primary`, `warning`, `success` y `catalog`.
- `GenreBadge`, `UserAvatar` y `AdminBadge`: etiquetas y avatares con variantes según el contexto.
- `Modal`: estructura compartida para las ventanas de detalle y administración; el cierre al tocar el fondo es opcional.
- `RefreshButton`, `RankingList` y `BrandLogo`: botón de actualización, lista de ranking y marca.
- `LibraryButton`, `ErrorAlert`, `RatingInput` y `SpoilerBadge`: acciones de biblioteca, errores, selección de puntuación y avisos de spoilers.
- `EmissionOptions` y `AdminSearch`: estados de emisión y buscadores reutilizados en la administración.

Los componentes se importan en las vistas donde se usan; sus datos y acciones se reciben mediante propiedades. Para comprobar sus variantes y comportamientos, ejecutar `node --test tests/components.test.js` desde la carpeta del frontend.

El panel de administración se organiza por sección: `AdminView` coordina las pestañas, `AdminAnimePanel`, `AdminGenresPanel` y `AdminUsersPanel` dibujan cada sección y los hooks `useAdminAnime`, `useAdminGenres` y `useAdminUsers` gestionan sus datos y acciones. Los hooks permanecen activos al cambiar de pestaña para conservar los formularios y filtros.

---

## 📋 Matriz de Endpoints Consumidos por Módulo

| Módulo | Endpoint Backend | Método | Funcionalidad en Frontend |
| :--- | :--- | :--- | :--- |
| **Auth & Usuarios** | `/api/auth/login`<br>`/api/auth/registro`<br>`/api/usuarios/me`<br>`/api/usuarios`<br>`/api/usuarios/:id/rol`<br>`/api/usuarios/:id` | `POST`<br>`POST`<br>`GET/PUT`<br>`GET`<br>`PATCH`<br>`DELETE` | Iniciar sesión y guardar JWT.<br>Registro de nuevos usuarios.<br>Consulta y actualización de nombre/avatar.<br>Listado general de usuarios (Admin).<br>Promoción o cambio de rol STD/ADMIN.<br>Baja definitiva de cuentas de usuario. |
| **Catálogo de Animes** | `/api/animes`<br>`/api/animes/:id`<br>`/api/animes`<br>`/api/animes/:id`<br>`/api/animes/:id/generos`<br>`/api/animes/:id`<br>`/api/animes/importar-externo` | `GET`<br>`GET`<br>`POST`<br>`PUT`<br>`PATCH`<br>`DELETE`<br>`POST` | Listado con filtros dinámicos y paginación.<br>Ficha técnica modal con chips de géneros.<br>Alta manual de anime con multiselect.<br>Modificación completa de anime.<br>Anexar géneros sin pisar existentes.<br>Eliminación de anime del catálogo.<br>Ingesta asistida desde MyAnimeList/Jikan. |
| **Catálogo de Géneros** | `/api/generos`<br>`/api/generos`<br>`/api/generos/:id`<br>`/api/generos/:id` | `GET`<br>`POST`<br>`PUT`<br>`DELETE` | Selector dinámico en filtros y en formularios.<br>Alta de nuevo género oficial.<br>Renombrado en línea.<br>Baja con validación de conflictos (409). |
| **Biblioteca & Seguimientos** | `/api/seguimientos`<br>`/api/seguimientos`<br>`/api/seguimientos/:id`<br>`/api/seguimientos/:id/incrementar`<br>`/api/seguimientos/:id` | `GET`<br>`POST`<br>`PUT`<br>`PATCH`<br>`DELETE` | Pestañas: Todos, Viendo, Completado, etc.<br>Añadir anime a la biblioteca personal.<br>Actualizar estado o capítulo.<br>Botón `+1 Cap` con regla de autocompletado.<br>Quitar título de la biblioteca. |
| **Reseñas Comunitarias** | `/api/resenas/anime/:id`<br>`/api/resenas`<br>`/api/resenas/:id`<br>`/api/resenas/:id` | `GET`<br>`POST`<br>`PUT`<br>`DELETE` | Consultar opiniones de un anime.<br>Publicar reseña (nota 1-10 y spoiler).<br>Modificar texto y puntuación.<br>Eliminación por el autor o moderación Admin. |
| **Analítica & Rankings** | `/api/usuarios/me/estadisticas`<br>`/api/stats/rankings` | `GET`<br>`GET` | Horas totales (minutos/60) y géneros más vistos.<br>Top 10 mejor puntuados y más seguidos. |
