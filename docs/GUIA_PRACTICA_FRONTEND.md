# Guía práctica para defender el frontend de Kiroku

Esta guía explica dónde encontrar el código y cómo realizar cambios sencillos durante la presentación. Los ejemplos se refieren únicamente al frontend.

## 1. La idea general

Kiroku está hecho con **React**. La aplicación se divide en piezas:

- **Vista:** representa una pantalla completa, por ejemplo el catálogo.
- **Componente:** es una pieza de interfaz que se puede usar dentro de una o varias vistas, por ejemplo una portada.
- **Hook:** concentra lógica y estado, por ejemplo la navegación o la biblioteca.
- **Servicio:** se comunica con la API del backend.
- **Estilos:** definen colores, tamaños y distribución. En este proyecto se utiliza Tailwind CSS y también hay reglas en CSS.

**Cómo explicarlo:** «Separé las responsabilidades en archivos. Una vista usa componentes para mostrar información y los hooks o servicios se ocupan de la lógica y los datos».

## 2. Mapa rápido de archivos

Todas estas rutas son relativas a la carpeta `frontend-grupo-LOTUS`.

| Si me preguntan por… | Archivo | Qué contiene |
| --- | --- | --- |
| Inicio de React | [`src/main.jsx`](../src/main.jsx) | Renderiza `App` dentro del elemento `root`. |
| Estructura principal y qué pantalla se muestra | [`src/App.jsx`](../src/App.jsx) | Une las vistas, el menú, el pie, la ficha y los hooks. |
| Rutas del navegador | [`src/hooks/useNavigation.js`](../src/hooks/useNavigation.js) | Relaciona nombres como `catalogo` con URL como `/catalogo`. |
| Menú lateral | [`src/components/layout/Sidebar.jsx`](../src/components/layout/Sidebar.jsx) | Botones del menú y sus nombres visibles. |
| Barra superior | [`src/components/layout/Navbar.jsx`](../src/components/layout/Navbar.jsx) | Botón del menú, marca y avatar. |
| Pie de página | [`src/components/layout/Footer.jsx`](../src/components/layout/Footer.jsx) | Texto institucional del pie. |
| Logo | [`src/components/layout/BrandLogo.jsx`](../src/components/layout/BrandLogo.jsx) | Presentación del logo usado en el menú y la barra. La imagen está en `public/kiroku_logo.png`. |
| Catálogo y tarjeta de cada anime | [`src/views/CatalogView.jsx`](../src/views/CatalogView.jsx) y [`src/components/anime/AnimeCard.jsx`](../src/components/anime/AnimeCard.jsx) | El catálogo muestra la grilla y la tarjeta reúne los datos y acciones de cada anime. |
| Imagen de portada compartida | [`src/components/anime/AnimeCover.jsx`](../src/components/anime/AnimeCover.jsx) | Muestra la portada y maneja el error de carga. |
| Ficha técnica | [`src/components/anime/AnimeDetailModal.jsx`](../src/components/anime/AnimeDetailModal.jsx) | Ventana con información y reseñas del anime seleccionado. |
| Estrella y puntuación | [`src/components/common/RatingDisplay.jsx`](../src/components/common/RatingDisplay.jsx) y [`RatingStar.jsx`](../src/components/common/RatingStar.jsx) | Número junto a la estrella, y símbolo o ícono individual. |
| Botones de acción compartidos | [`src/components/common/Button.jsx`](../src/components/common/Button.jsx) | Colores para las variantes principales, advertencia, éxito y catálogo. |
| Etiqueta de género | [`src/components/anime/GenreBadge.jsx`](../src/components/anime/GenreBadge.jsx) | Estilo compartido de los géneros. |
| Avatar | [`src/components/common/UserAvatar.jsx`](../src/components/common/UserAvatar.jsx) | Avatar reutilizado en reseñas y administración, con variantes. |
| Colores y ajuste de portadas | [`src/index.css`](../src/index.css) | Variables CSS compartidas y estilos globales. |
| Configuración de colores de Tailwind | [`tailwind.config.js`](../tailwind.config.js) | Conecta las clases `bg-fondo`, `bg-superficie` y otras con las variables CSS. |
| Comunicación con el backend | [`src/services/api.js`](../src/services/api.js) | URL base y funciones para hacer solicitudes a la API. |
| Lógica de la biblioteca | [`src/hooks/useLibrary.js`](../src/hooks/useLibrary.js) | Carga y agrega animes a la biblioteca. |
| Sesión del usuario | [`src/hooks/useSession.js`](../src/hooks/useSession.js) | Estado del usuario, recuperación de sesión y cierre de sesión. |
| Panel de administración | [`src/views/AdminView.jsx`](../src/views/AdminView.jsx) | Coordina las secciones de series, géneros y usuarios. |
| Notificación flotante | [`src/components/common/Toast.jsx`](../src/components/common/Toast.jsx) | Presentación del mensaje; su estado se controla desde [`useToast.js`](../src/hooks/useToast.js). |
| Botón de biblioteca | [`src/components/common/LibraryButton.jsx`](../src/components/common/LibraryButton.jsx) | Acción compartida por el catálogo y la ficha, con variantes de presentación. |
| Aviso de error | [`src/components/common/ErrorAlert.jsx`](../src/components/common/ErrorAlert.jsx) | Presenta errores en catálogo, perfil y administración. |
| Puntuación y spoilers | [`src/components/common/RatingInput.jsx`](../src/components/common/RatingInput.jsx) y [`SpoilerBadge.jsx`](../src/components/common/SpoilerBadge.jsx) | Selector de calificación y presentación de avisos de spoilers. |
| Estados de emisión y buscadores de administración | [`src/components/common/EmissionOptions.jsx`](../src/components/common/EmissionOptions.jsx) y [`AdminSearch.jsx`](../src/components/common/AdminSearch.jsx) | Opciones compartidas de emisión y campo de búsqueda de administración. |

Las otras pantallas están en `src/views`: `DashboardView.jsx`, `LibraryView.jsx`, `ReviewsView.jsx`, `ProfileView.jsx` y `NotFoundView.jsx`.

## 3. Rutas: no confundir con imports

### ¿Dónde están las rutas de la aplicación?

En [`src/hooks/useNavigation.js`](../src/hooks/useNavigation.js), en el objeto `routes`:

```js
const routes = {
  catalogo: '/catalogo',
  dashboard: '/dashboard',
  biblioteca: '/biblioteca',
  resenas: '/resenas',
  perfil: '/perfil',
  admin: '/admin',
};
```

Por ejemplo, `catalogo` es el identificador que usa la aplicación y `/catalogo` es la dirección que aparece en el navegador. La ruta `/` también abre el catálogo. Si la URL no coincide, se muestra la vista 404.

La función `navigate` cambia la URL con `window.history.pushState`; el evento `popstate` permite actualizar la vista al usar atrás o adelante en el navegador. Esta aplicación **no usa React Router**.

Luego, [`src/App.jsx`](../src/App.jsx) revisa `activeNav` y decide qué vista mostrar:

```jsx
{activeNav === 'catalogo' && (
  <CatalogView
    libraryMap={libraryMap}
    onAddToLibrary={handleAddToLibrary}
    onShowToast={showToast}
    onOpenDetail={handleOpenDetail}
  />
)}
```

El menú lateral está en `Sidebar.jsx`: sus botones llaman a `onNavChange` con el identificador, por ejemplo `catalogo`.

### ¿Y qué es un import?

```jsx
import CatalogView from './views/CatalogView';
```

Esto **no es una ruta del navegador**. Es la ubicación del archivo que JavaScript necesita para poder usar el componente.

### Si me piden cambiar `/catalogo` por `/animes`

1. Abrir `src/hooks/useNavigation.js`.
2. En `routes`, reemplazar `catalogo: '/catalogo'` por `catalogo: '/animes'`.
3. Guardar y probar el botón del catálogo, la URL `/animes` y los botones atrás/adelante.
4. Saber explicar que `/` seguirá abriendo el catálogo, pero `/catalogo` pasará a ser una URL no reconocida, salvo que se agregue explícitamente como ruta alternativa.

Cambiar solo el `label` del menú cambia el texto visible, **no** la URL.

## 4. Cambios visuales que podrían pedir

### A. Cambiar el fondo principal

En [`src/index.css`](../src/index.css), dentro de `:root`, buscar:

```css
--fondo-pagina: 15 23 42;
```

Por ejemplo, para probar un azul grisáceo:

```css
--fondo-pagina: 30 41 59;
```

Los tres números son los valores **rojo, verde y azul**. Se escriben separados por espacios. Guardar y mirar el navegador.

Otras variables cercanas:

| Variable | Qué cambia |
| --- | --- |
| `--fondo-superficie` | Fondo habitual de tarjetas y paneles. |
| `--fondo-admin` | Fondo de los paneles de administración. |
| `--fondo-profundo` | Fondo oscuro de campos, menú lateral y otras zonas. |
| `--brillo-azul` y `--brillo-celeste` | Colores de los brillos del fondo principal. |

**Importante:** no todos los colores de la aplicación dependen de estas variables. Los botones de acción compartidos tienen variantes en `src/components/common/Button.jsx`; otros bordes y estados conservan estilos propios.

### B. Cambiar el color de la estrella

En `src/index.css`, dentro de `:root`, buscar:

```css
--rating-star-color: #cbd5e1;
```

Para probar estrellas plateadas:

```css
--rating-star-color: silver;
```

`RatingDisplay.jsx` reúne el número y la estrella: la variable cambia **ambos juntos** en las puntuaciones. `RatingStar.jsx` dibuja el símbolo o ícono. El selector nativo de reseñas usa la constante de texto `RATING_STAR` y su color depende del selector.

### C. Cambiar cómo se ajustan las portadas

En `src/index.css`:

```css
--portada-ajuste: cover;
```

Para mostrar la imagen completa dentro del espacio disponible:

```css
--portada-ajuste: contain;
```

- `cover` llena el espacio y puede recortar la imagen.
- `contain` muestra la imagen completa, pero puede dejar espacios libres.

Esto afecta a las imágenes que usan `AnimeCover`, por ejemplo en catálogo, ficha, biblioteca, ranking y administración. No cambia los avatares, el logo ni la imagen de la página 404.

### D. Cambiar la forma de la tarjeta o de la portada solo en el catálogo

En [`src/views/CatalogView.jsx`](../src/views/CatalogView.jsx), `animes.map` llama al componente para cada resultado:

```jsx
{animes.map((anime) => (
  <AnimeCard
    key={anime._id}
    anime={anime}
    isAdded={!!libraryMap[String(anime._id)]}
    onAddToLibrary={onAddToLibrary}
    onOpenDetail={onOpenDetail}
  />
))}
```

La estructura compartida está en [`src/components/anime/AnimeCard.jsx`](../src/components/anime/AnimeCard.jsx): modificarla cambia todas las tarjetas del catálogo.

- Para probar bordes menos redondeados de la tarjeta, cambiar `rounded-2xl` por `rounded-lg` en ese `div`.
- La caja de la portada está dentro de la tarjeta y tiene `aspect-[3/4] rounded-xl`. Por ejemplo, `aspect-square` la hace cuadrada en el catálogo.
- El componente `AnimeCover` muestra la imagen, pero el tamaño y la forma de esta presentación los determina su contenedor en `AnimeCard.jsx`. Las demás vistas tienen sus propias clases de tamaño.

No reemplazar otras clases ni los `{...}`: cada clase cumple una función.

### E. Cambiar el nombre de una opción del menú

En [`src/components/layout/Sidebar.jsx`](../src/components/layout/Sidebar.jsx), buscar `navItems`:

```js
{ id: 'catalogo', label: 'Catálogo de Animes', icon: Film },
```

Por ejemplo, cambiar solamente `label` a `'Animes'`. El `id` sigue siendo `catalogo` y la ruta sigue siendo `/catalogo`.

### F. Cambiar el texto del pie

Abrir [`src/components/layout/Footer.jsx`](../src/components/layout/Footer.jsx) y modificar el texto dentro del elemento correspondiente, por ejemplo `cada historia deja una huella.`.

### G. Cambiar el color de las etiquetas de género

Abrir [`src/components/anime/GenreBadge.jsx`](../src/components/anime/GenreBadge.jsx). La clase compartida `text-blue-300` controla el color del texto de las etiquetas que usan ese componente. Por ejemplo, probar `text-slate-200`.

Las variantes `catalog`, `detail` y `table` definen diferencias de tamaño y fondo según dónde aparece la etiqueta.

## 5. Cómo ejecutar y comprobar un cambio

Abrir una terminal en la carpeta `frontend-grupo-LOTUS`:

```powershell
npm run dev
```

Abrir la dirección local que muestra Vite. Después de guardar un archivo, comprobar el cambio en el navegador y recorrer las vistas afectadas. Por ejemplo, para `--portada-ajuste`, mirar catálogo y ficha técnica.

Para comprobar que el proyecto compila:

```powershell
npm run build
```

Para ejecutar las pruebas de componentes:

```powershell
node --test tests\components.test.js
```

Si algo falla, leer el mensaje de la terminal y revisar el archivo y la línea indicados. Una compilación correcta **no garantiza** que todos los flujos o la conexión al backend funcionen; también hay que probarlos.

## 6. Preguntas básicas con respuestas

1. **¿Qué es el frontend?**  
   Es la parte con la que interactúa el usuario en el navegador: pantallas, botones, formularios y presentación de datos.

2. **¿Qué es React?**  
   Es una biblioteca de JavaScript para construir interfaces a partir de componentes.

3. **¿Qué es un componente?**  
   Es una pieza de interfaz definida normalmente como una función. Puede recibir datos y acciones para mostrar diferentes contenidos.

4. **¿Qué es una vista?**  
   Es la pantalla de una sección. Puede combinar varios componentes; por ejemplo, `CatalogView` muestra tarjetas `AnimeCard`, que utilizan `AnimeCover`.

5. **¿Por qué separar componentes?**  
   Para reutilizar una misma implementación y facilitar su lectura, mantenimiento y modificación.

6. **¿Dónde se definen las URL del frontend?**  
   En el objeto `routes` de `src/hooks/useNavigation.js`. `App.jsx` decide qué vista mostrar según la ruta activa.

7. **¿Un import es una ruta del frontend?**  
   No. Un `import` indica de qué archivo se trae código. Una ruta como `/biblioteca` es una dirección de la aplicación en el navegador.

8. **¿Dónde está la tarjeta de un anime?**  
   Está en `src/components/anime/AnimeCard.jsx`. `CatalogView.jsx` la llama en `animes.map(...)` y le pasa los datos del objeto `anime`.

9. **¿Dónde está la imagen de la tarjeta?**  
   Se muestra usando `AnimeCover.jsx`; `AnimeCard.jsx` le pasa el anime y las clases para esa presentación.

10. **¿Cada anime tiene un archivo de tarjeta diferente?**  
    No. Se reutiliza el componente `AnimeCard` con los datos de cada anime mediante `map`.

11. **¿Qué son las props?**  
    Son los valores que un componente recibe de otro. Por ejemplo, en `<AnimeCover anime={anime} />`, `anime` es una prop.

12. **¿Qué hace `useState`?**  
    Permite a un componente guardar un valor que puede cambiar y actualizar la interfaz. Por ejemplo, se usa para la vista actual y los filtros.

13. **¿Qué es un hook personalizado?**  
    Es una función que usa hooks de React para organizar lógica reutilizable. `useNavigation` gestiona la navegación y `useLibrary`, la biblioteca.

14. **¿De dónde vienen los animes?**  
    La vista consulta la API mediante funciones de `src/services/api.js`; la información la proporciona el backend.

15. **¿Dónde se cambia la URL base de la API?**  
    `src/services/api.js` utiliza `VITE_API_URL` si está configurada; de lo contrario usa la dirección predeterminada. Se puede configurar localmente mediante un archivo `.env`, sin publicar credenciales.

16. **¿Qué es Tailwind CSS?**  
    Es una herramienta que proporciona clases de estilo como `text-white`, `rounded-xl` o `p-4`, usadas directamente en `className`.

17. **¿Qué es JSX?**  
    Es la sintaxis que permite escribir estructuras parecidas a HTML dentro de JavaScript, como `<AnimeCover anime={anime} />`.

18. **¿Para qué sirve `className`?**  
    Asigna clases de CSS a un elemento o componente. En JSX se usa `className` en lugar de `class`.

19. **¿Dónde está la ficha de un anime?**  
    En `src/components/anime/AnimeDetailModal.jsx`. Se abre desde la aplicación con el anime seleccionado.

20. **¿Cómo se restringe la vista de administración?**  
    `App.jsx` envuelve `AdminView` con `RouteGuard` y exige el rol `ADMIN`. La autorización real de las operaciones debe comprobarla también el backend.

21. **¿Qué significa `onClick`?**  
    Indica qué función ejecutar cuando se hace clic. Por ejemplo, el botón de ficha llama a `onOpenDetail(anime)`.

22. **¿Qué diferencia hay entre `npm run dev` y `npm run build`?**  
    `dev` inicia el servidor de desarrollo; `build` genera una versión compilada para producción.

23. **¿Todo el frontend está en un único archivo?**  
    No. `App.jsx` coordina vistas, componentes y hooks. Cada archivo tiene una responsabilidad.

24. **¿Está absolutamente todo centralizado y sin repetición?**  
    No. Se centralizaron varias piezas y estilos compartidos, pero hay estilos y comportamientos propios de cada vista. Conviene explicar dónde se modifica cada caso en lugar de afirmar que no existe ninguna repetición.

## 7. Ensayo rápido antes de presentar

1. Ubicar `routes` y explicar la diferencia entre URL e import.
2. Encontrar `AnimeCard` en `animes.map` y señalar dónde utiliza `AnimeCover`.
3. Cambiar temporalmente `--fondo-pagina` y comprobar el resultado.
4. Cambiar temporalmente `--portada-ajuste` a `contain` y mirar catálogo y ficha.
5. Restaurar los valores si los cambios eran solo de práctica.
6. Ejecutar `npm run build` y verificar que termine sin errores.

Los ejemplos son cambios locales. No es necesario hacer commit ni subir nada para practicar.
