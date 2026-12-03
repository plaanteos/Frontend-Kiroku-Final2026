# Preguntas teóricas de frontend para el final

Estas son **preguntas posibles**, no una lista oficial. En cada una tenés:

- **Respuesta teórica:** qué significa el concepto, independientemente de Kiroku.
- **Dónde encontrarlo:** un ejemplo real para señalar y explicar en el código.

Para estudiar, intentá primero responder la pregunta sin mirar. Después abrí el archivo indicado y buscá el elemento mencionado. Para practicar cambios visuales, consultá la [guía práctica](./GUIA_PRACTICA_FRONTEND.md).

## 1. Fundamentos de frontend y web

### 1. ¿Qué es el frontend?

**Respuesta:** Es la parte de una aplicación con la que interactúa el usuario: presenta información, recibe acciones y muestra resultados en el navegador.

**Dónde encontrarlo:** [`src/views/CatalogView.jsx`](../src/views/CatalogView.jsx) define la pantalla del catálogo.

### 2. ¿Cuál es la diferencia entre frontend y backend?

**Respuesta:** El frontend maneja la interfaz; el backend atiende solicitudes, aplica reglas y permisos y accede a los datos. Se comunican mediante una API; el navegador no necesita conectarse directamente a la base de datos.

**Dónde encontrarlo:** [`src/services/api.js`](../src/services/api.js) realiza solicitudes del frontend al backend.

### 3. ¿Qué es una aplicación cliente-servidor?

**Respuesta:** Es un modelo en el que un cliente solicita información o acciones y un servidor procesa la solicitud y devuelve una respuesta. El navegador es el cliente y la API es el servidor.

**Dónde encontrarlo:** en [`api.js`](../src/services/api.js), `fetch` envía solicitudes a `API_BASE`.

### 4. ¿Qué es una SPA?

**Respuesta:** Una *Single Page Application* carga una página principal y actualiza la interfaz en el navegador durante la navegación, sin solicitar un documento HTML nuevo para cada sección.

**Dónde encontrarlo:** [`src/App.jsx`](../src/App.jsx) muestra distintas vistas según `activeNav`; [`useNavigation.js`](../src/hooks/useNavigation.js) gestiona la URL.

### 5. ¿Qué son HTML, CSS y JavaScript?

**Respuesta:** HTML aporta la estructura del documento; CSS define la presentación; JavaScript implementa comportamiento e interacción. En React se usa JSX para describir la interfaz desde JavaScript.

**Dónde encontrarlo:** [`index.html`](../index.html) tiene el elemento raíz; [`src/index.css`](../src/index.css) contiene estilos; [`src/main.jsx`](../src/main.jsx) inicia React.

### 6. ¿Qué es el DOM?

**Respuesta:** Es la representación en forma de árbol de los elementos de una página, que el navegador expone a JavaScript para consultar o actualizar su contenido.

**Dónde encontrarlo:** en [`main.jsx`](../src/main.jsx), `document.getElementById('root')` busca un elemento del DOM donde React monta la aplicación.

### 7. ¿Qué es el diseño responsive?

**Respuesta:** Es el diseño que adapta la interfaz a distintos tamaños de pantalla, como celulares y computadoras.

**Dónde encontrarlo:** en [`CatalogView.jsx`](../src/views/CatalogView.jsx), la grilla utiliza clases como `grid-cols-2`, `sm:grid-cols-3` y `lg:grid-cols-5`.

## 2. React y componentes

### 8. ¿Qué es React?

**Respuesta:** Es una biblioteca de JavaScript para crear interfaces mediante componentes. React vuelve a representar las partes necesarias cuando cambian sus datos.

**Dónde encontrarlo:** [`main.jsx`](../src/main.jsx) monta `App`; [`App.jsx`](../src/App.jsx) combina las vistas.

### 9. ¿Qué es un componente?

**Respuesta:** Es una pieza de interfaz con una responsabilidad definida. Puede recibir datos y acciones para mostrar distintos contenidos sin copiar su implementación.

**Dónde encontrarlo:** [`AnimeCard.jsx`](../src/components/anime/AnimeCard.jsx) define una tarjeta; [`CatalogView.jsx`](../src/views/CatalogView.jsx) la utiliza para cada resultado.

### 10. ¿Por qué conviene reutilizar componentes?

**Respuesta:** Porque permite mantener una implementación compartida, reducir duplicaciones y facilitar cambios o correcciones. No significa que todo elemento deba convertirse en componente ni que desaparezca toda repetición.

**Dónde encontrarlo:** [`RatingDisplay.jsx`](../src/components/common/RatingDisplay.jsx) se utiliza para mostrar puntuaciones en distintas partes.

### 11. ¿Qué es JSX?

**Respuesta:** Es una extensión de sintaxis de JavaScript que permite describir interfaces con etiquetas similares a HTML. Se transforma para que React pueda procesarla.

**Dónde encontrarlo:** en [`CatalogView.jsx`](../src/views/CatalogView.jsx), `<AnimeCard ... />` crea un elemento del componente.

### 12. ¿Qué es una prop?

**Respuesta:** Es un dato que un componente recibe de su componente padre. Puede ser texto, un objeto, una función u otro valor. El componente que la recibe no debe modificarla directamente.

**Dónde encontrarlo:** `anime` y `onOpenDetail` se pasan desde [`CatalogView.jsx`](../src/views/CatalogView.jsx) a [`AnimeCard.jsx`](../src/components/anime/AnimeCard.jsx).

### 13. ¿Qué es el estado de un componente?

**Respuesta:** Es información que React administra para un componente y que puede cambiar a lo largo del tiempo. Actualizarla mediante su función correspondiente hace que React vuelva a renderizar.

**Dónde encontrarlo:** en [`ProfileView.jsx`](../src/views/ProfileView.jsx), `email` y `setEmail` guardan y actualizan el correo escrito.

### 14. ¿Cuál es la diferencia entre props y estado?

**Respuesta:** Las props llegan desde otro componente; el estado es administrado por el componente o hook que lo declara. Un componente padre puede pasar su estado como prop a un hijo.

**Dónde encontrarlo:** [`App.jsx`](../src/App.jsx) recibe `user` desde `useSession` y lo pasa como prop a varias vistas.

### 15. ¿Qué hace `useState`?

**Respuesta:** Es un hook de React que devuelve el valor actual de un estado y una función para actualizarlo.

**Dónde encontrarlo:** en [`ReviewsView.jsx`](../src/views/ReviewsView.jsx), `const [spoiler, setSpoiler] = useState(false)` guarda si se marcó la advertencia.

### 16. ¿Qué es un hook personalizado?

**Respuesta:** Es una función cuyo nombre comienza con `use` y que organiza lógica relacionada mediante hooks de React. Permite separar esa lógica de la presentación.

**Dónde encontrarlo:** [`useLibrary.js`](../src/hooks/useLibrary.js) concentra el mapa y las acciones relacionadas con la biblioteca.

### 17. ¿Qué es una renderización?

**Respuesta:** Es el proceso por el cual React ejecuta componentes para determinar qué debe mostrarse. Luego compara el resultado con el anterior y actualiza el DOM según corresponda.

**Dónde encontrarlo:** en [`CatalogView.jsx`](../src/views/CatalogView.jsx), cambiar `animes` actualiza las tarjetas mostradas.

### 18. ¿Qué hace `useEffect`?

**Respuesta:** Permite sincronizar un componente con algo externo después de renderizar, por ejemplo una solicitud o un evento del navegador. La lista de dependencias indica cuándo debe volver a ejecutarse.

**Dónde encontrarlo:** [`useNavigation.js`](../src/hooks/useNavigation.js) agrega un listener de `popstate` y lo elimina en la función de limpieza.

### 19. ¿Para qué sirve la limpieza de un efecto?

**Respuesta:** Para deshacer una suscripción, temporizador u otro recurso cuando el efecto se reemplaza o el componente se desmonta, evitando que siga activo innecesariamente.

**Dónde encontrarlo:** [`useToast.js`](../src/hooks/useToast.js) limpia el temporizador con `clearTimeout`.

### 20. ¿Qué hace `useRef`?

**Respuesta:** Guarda una referencia cuyo valor puede mantenerse entre renderizaciones. Cambiar `.current` no provoca una nueva renderización por sí solo.

**Dónde encontrarlo:** en [`useToast.js`](../src/hooks/useToast.js), `timer.current` guarda el identificador del temporizador.

### 21. ¿Qué es el renderizado condicional?

**Respuesta:** Es mostrar o no un elemento según se cumpla una condición.

**Dónde encontrarlo:** [`App.jsx`](../src/App.jsx) muestra `CatalogView` cuando `activeNav === 'catalogo'`.

### 22. ¿Qué significa componer componentes?

**Respuesta:** Es construir una pieza más grande combinando piezas más pequeñas. Cada una conserva una responsabilidad.

**Dónde encontrarlo:** [`AnimeCard.jsx`](../src/components/anime/AnimeCard.jsx) combina `AnimeCover`, `GenreBadge`, `RatingDisplay` y `LibraryButton`.

### 23. ¿Qué es `children` en React?

**Respuesta:** Es la prop que representa el contenido colocado entre la etiqueta de apertura y la de cierre de un componente.

**Dónde encontrarlo:** [`Modal.jsx`](../src/components/common/Modal.jsx) recibe `children` y lo muestra dentro del panel.

## 3. JavaScript aplicado a la interfaz

### 24. ¿Qué hacen `import` y `export`?

**Respuesta:** `export` hace disponible código de un módulo; `import` permite usarlo desde otro archivo. Ayudan a dividir el programa en módulos.

**Dónde encontrarlo:** [`App.jsx`](../src/App.jsx) importa las vistas que utiliza.

### 25. ¿Qué hace `map`?

**Respuesta:** Recorre un arreglo y crea uno nuevo a partir del resultado de aplicar una función a cada elemento.

**Dónde encontrarlo:** [`CatalogView.jsx`](../src/views/CatalogView.jsx) usa `animes.map(...)` para crear una tarjeta por anime.

### 26. ¿Qué hace `filter`?

**Respuesta:** Crea un arreglo nuevo con los elementos que cumplen una condición.

**Dónde encontrarlo:** en [`LibraryView.jsx`](../src/views/LibraryView.jsx), tras eliminar un seguimiento se usa `filter` para quitarlo de la lista mostrada.

### 27. ¿Para qué sirve `key` en una lista de React?

**Respuesta:** Identifica cada elemento entre renderizaciones para que React pueda asociarlo correctamente con el elemento anterior cuando la lista cambia.

**Dónde encontrarlo:** [`CatalogView.jsx`](../src/views/CatalogView.jsx) usa `key={anime._id}` en cada `AnimeCard`.

### 28. ¿Qué es una función callback?

**Respuesta:** Es una función que se pasa como argumento o prop para que otra parte del programa la ejecute cuando corresponda.

**Dónde encontrarlo:** [`AnimeCard.jsx`](../src/components/anime/AnimeCard.jsx) recibe `onOpenDetail` y la llama al pulsar “Ficha técnica”.

### 29. ¿Qué hace el operador `...`?

**Respuesta:** En un objeto o arreglo, el operador *spread* permite expandir sus propiedades o elementos. Se usa, por ejemplo, para crear un objeto nuevo a partir de uno existente.

**Dónde encontrarlo:** en [`useLibrary.js`](../src/hooks/useLibrary.js), `{ ...prev, [String(animeId)]: true }` crea un mapa actualizado.

### 30. ¿Qué es una actualización inmutable?

**Respuesta:** Es generar un nuevo valor en lugar de modificar directamente el anterior. En React ayuda a representar los cambios de estado de forma predecible.

**Dónde encontrarlo:** [`useLibrary.js`](../src/hooks/useLibrary.js) crea un objeto nuevo con `...prev` antes de actualizar la biblioteca.

### 31. ¿Qué significa `?.`?

**Respuesta:** Es el encadenamiento opcional: permite acceder a una propiedad o llamar a una función solo si el valor anterior no es `null` ni `undefined`.

**Dónde encontrarlo:** [`useLibrary.js`](../src/hooks/useLibrary.js) usa `s.anime_id?._id` al leer un seguimiento.

## 4. Eventos y formularios

### 32. ¿Qué es un evento?

**Respuesta:** Es una acción que el navegador puede comunicar al programa, como un clic, un cambio en un campo o el envío de un formulario.

**Dónde encontrarlo:** [`AnimeCard.jsx`](../src/components/anime/AnimeCard.jsx) usa `onClick` para abrir la ficha.

### 33. ¿Qué hace `event.preventDefault()`?

**Respuesta:** Evita la acción predeterminada del navegador asociada a un evento. En un formulario, evita el envío tradicional que recargaría o navegaría la página.

**Dónde encontrarlo:** `handleSearchSubmit` en [`CatalogView.jsx`](../src/views/CatalogView.jsx) llama a `e.preventDefault()` antes de buscar.

### 34. ¿Qué hace `event.stopPropagation()`?

**Respuesta:** Detiene la propagación del evento hacia elementos superiores. No es lo mismo que impedir la acción predeterminada.

**Dónde encontrarlo:** [`Modal.jsx`](../src/components/common/Modal.jsx) lo usa en el contenido cuando existe una acción de cierre al hacer clic en el fondo.

### 35. ¿Qué es un campo controlado?

**Respuesta:** Es un campo cuyo valor se obtiene del estado de React y cuyo cambio actualiza ese estado mediante un evento.

**Dónde encontrarlo:** el correo en [`ProfileView.jsx`](../src/views/ProfileView.jsx) usa `value={email}` y actualiza el estado con `onChange`.

### 36. ¿Por qué validar formularios en el frontend y también en el backend?

**Respuesta:** El frontend puede mostrar errores rápidamente y mejorar la experiencia. El backend debe volver a validar porque las solicitudes pueden enviarse o alterarse sin usar la interfaz.

**Dónde encontrarlo:** [`ReviewsView.jsx`](../src/views/ReviewsView.jsx) usa `required` y `maxLength`; [`RatingInput.jsx`](../src/components/common/RatingInput.jsx) limita el rango de puntuación.

## 5. Navegación y solicitudes

### 37. ¿Qué es una ruta del frontend?

**Respuesta:** Es una dirección que la aplicación interpreta para decidir qué contenido mostrar. No es lo mismo que la ruta de un archivo en un `import`.

**Dónde encontrarlo:** el objeto `routes` de [`useNavigation.js`](../src/hooks/useNavigation.js) relaciona `catalogo` con `/catalogo`.

### 38. ¿Qué es la History API?

**Respuesta:** Es una API del navegador para trabajar con el historial. `pushState` agrega una entrada; `popstate` permite reaccionar al navegar por el historial.

**Dónde encontrarlo:** [`useNavigation.js`](../src/hooks/useNavigation.js) utiliza ambos. Este proyecto no usa React Router.

### 39. ¿Qué diferencia hay entre una ruta del frontend y un endpoint?

**Respuesta:** Una ruta del frontend identifica una pantalla; un endpoint es una dirección de la API a la que se envía una solicitud.

**Dónde encontrarlo:** `/catalogo` se define en [`useNavigation.js`](../src/hooks/useNavigation.js); `getAnimes` solicita `/animes` a la base de API en [`api.js`](../src/services/api.js).

### 40. ¿Qué es HTTP?

**Respuesta:** Es un protocolo de comunicación entre cliente y servidor. Una solicitud incluye, entre otros elementos, una URL y un método; la respuesta incluye un código de estado y puede incluir datos.

**Dónde encontrarlo:** [`api.js`](../src/services/api.js) utiliza `fetch` para enviar solicitudes HTTP.

### 41. ¿Qué diferencia hay entre GET, POST, PUT, PATCH y DELETE?

**Respuesta:** Generalmente, GET consulta; POST crea o solicita una acción; PUT actualiza un recurso; PATCH aplica una modificación parcial; y DELETE elimina. El comportamiento exacto lo define la API.

**Dónde encontrarlo:** [`api.js`](../src/services/api.js) define `getAnimes`, `crearSeguimiento`, `actualizarSeguimiento`, `incrementarEpisodio` y `eliminarSeguimiento`.

### 42. ¿Qué es JSON?

**Respuesta:** Es un formato de texto para intercambiar datos estructurados, usando objetos, arreglos, cadenas, números, booleanos y `null`.

**Dónde encontrarlo:** [`api.js`](../src/services/api.js) usa `JSON.stringify` para enviar cuerpos y `res.json()` para leer respuestas.

### 43. ¿Qué son los códigos de estado HTTP?

**Respuesta:** Son números que informan el resultado de una solicitud. Por ejemplo, 200 indica éxito, 204 éxito sin cuerpo, 401 falta de autenticación válida, 403 acceso denegado y 404 recurso o ruta no encontrada. El detalle depende de la API.

**Dónde encontrarlo:** [`api.js`](../src/services/api.js) trata especialmente los estados 204 y 401 y comprueba `res.ok`.

### 44. ¿Qué son los parámetros de consulta?

**Respuesta:** Son valores incluidos después de `?` en una URL para enviar opciones como filtros, búsqueda o paginación.

**Dónde encontrarlo:** [`CatalogView.jsx`](../src/views/CatalogView.jsx) usa `URLSearchParams` para preparar filtros y página.

### 45. ¿Qué significa que una operación sea asíncrona?

**Respuesta:** Que su resultado se obtiene más tarde, por ejemplo al recibir una respuesta de red. Mientras espera, el navegador puede continuar atendiendo otras tareas.

**Dónde encontrarlo:** `cargarCatalogo` en [`CatalogView.jsx`](../src/views/CatalogView.jsx) espera una solicitud a la API.

### 46. ¿Qué hacen `async` y `await`?

**Respuesta:** Una función `async` devuelve una promesa. `await` espera el resultado de una promesa dentro de esa función; si falla, el error puede tratarse con `catch`.

**Dónde encontrarlo:** [`useAnimeDetail.js`](../src/hooks/useAnimeDetail.js) usa `async` y `await` para obtener detalle y reseñas.

### 47. ¿Para qué sirven `try`, `catch` y `finally`?

**Respuesta:** `try` contiene operaciones que pueden fallar, `catch` trata el error y `finally` ejecuta la limpieza tanto si hubo éxito como si hubo fallo.

**Dónde encontrarlo:** [`CatalogView.jsx`](../src/views/CatalogView.jsx) muestra un error si falla la carga y en `finally` termina el estado de carga.

### 48. ¿Qué es la retroalimentación visual?

**Respuesta:** Es informar al usuario sobre el estado o resultado de una acción: carga, éxito, error o botón deshabilitado, por ejemplo.

**Dónde encontrarlo:** el catálogo muestra “Cargando catálogo...” mientras espera; [`ErrorAlert.jsx`](../src/components/common/ErrorAlert.jsx) presenta mensajes de error.

## 6. Sesión y seguridad

### 49. ¿Qué diferencia hay entre autenticación y autorización?

**Respuesta:** Autenticación es comprobar quién es el usuario. Autorización es decidir qué acciones o recursos puede usar.

**Dónde encontrarlo:** el inicio de sesión se presenta en [`ProfileView.jsx`](../src/views/ProfileView.jsx); [`RouteGuard.jsx`](../src/components/common/RouteGuard.jsx) restringe la vista de administración según el rol.

### 50. ¿Qué es un JWT?

**Respuesta:** Es un token con información que el servidor puede firmar para que luego se verifique su integridad. No debe tratarse como una contraseña ni asumirse que su contenido está cifrado.

**Dónde encontrarlo:** el token recibido al iniciar sesión se guarda en [`ProfileView.jsx`](../src/views/ProfileView.jsx), y [`api.js`](../src/services/api.js) lo envía en la cabecera `Authorization`.

### 51. ¿Qué es `localStorage`?

**Respuesta:** Es un almacenamiento del navegador que conserva datos entre recargas. Es accesible desde JavaScript de la página; por eso un problema como XSS puede poner en riesgo sus contenidos.

**Dónde encontrarlo:** [`useSession.js`](../src/hooks/useSession.js) consulta y elimina el token guardado.

### 52. ¿Por qué ocultar una pantalla no alcanza para protegerla?

**Respuesta:** Porque el código del navegador puede modificarse o ignorarse. El servidor debe validar la identidad y los permisos de cada operación protegida.

**Dónde encontrarlo:** [`App.jsx`](../src/App.jsx) usa `RouteGuard` para la interfaz, pero las operaciones de administración se solicitan a la API mediante [`api.js`](../src/services/api.js).

### 53. ¿Qué es una variable de entorno y por qué `VITE_` no guarda secretos?

**Respuesta:** Es una forma de configurar una aplicación según el entorno. En Vite, las variables con prefijo `VITE_` se exponen al código del cliente, por lo que no deben contener contraseñas ni claves privadas.

**Dónde encontrarlo:** [`api.js`](../src/services/api.js) usa `import.meta.env.VITE_API_URL` como dirección configurable.

## 7. Estilos, herramientas y despliegue

### 54. ¿Qué es CSS?

**Respuesta:** Es el lenguaje que define la presentación visual: colores, tamaños, distribución, espaciado y otros estilos.

**Dónde encontrarlo:** [`src/index.css`](../src/index.css) declara estilos y variables compartidas.

### 55. ¿Qué es una variable CSS?

**Respuesta:** Es una propiedad personalizada, como `--color`, cuyo valor se puede reutilizar con `var(--color)`. Cambiarla puede afectar a todos los estilos que la utilicen.

**Dónde encontrarlo:** [`index.css`](../src/index.css) define `--rating-star-color` y la usa para colorear la puntuación y la estrella.

### 56. ¿Qué es Tailwind CSS?

**Respuesta:** Es una herramienta de estilos basada en clases utilitarias. Cada clase aplica una regla o conjunto pequeño de reglas.

**Dónde encontrarlo:** [`AnimeCard.jsx`](../src/components/anime/AnimeCard.jsx) usa clases como `p-3`, `rounded-2xl` y `flex`.

### 57. ¿Qué significan `cover` y `contain`?

**Respuesta:** Son valores de `object-fit`: `cover` llena el espacio y puede recortar la imagen; `contain` muestra la imagen completa y puede dejar espacios libres.

**Dónde encontrarlo:** `--portada-ajuste` en [`index.css`](../src/index.css) se aplica a `anime-cover`; [`AnimeCover.jsx`](../src/components/anime/AnimeCover.jsx) usa esa clase.

### 58. ¿Qué es Vite?

**Respuesta:** Es una herramienta que proporciona un servidor de desarrollo y genera una versión compilada de la aplicación para producción.

**Dónde encontrarlo:** los comandos `dev` y `build` están en [`package.json`](../package.json).

### 59. ¿Qué diferencia hay entre desarrollo y producción?

**Respuesta:** En desarrollo se trabaja con herramientas que facilitan ver cambios y errores. Para producción se genera una versión preparada para ser distribuida por un servicio de hosting.

**Dónde encontrarlo:** `npm run dev` inicia Vite; `npm run build` genera la compilación, según [`package.json`](../package.json).

### 60. ¿Por qué una SPA desplegada puede necesitar reescrituras?

**Respuesta:** Al abrir directamente una ruta, el servidor de hosting debe entregar el documento principal para que la aplicación cliente pueda interpretar la URL. La configuración depende del hosting.

**Dónde encontrarlo:** [`vercel.json`](../vercel.json) reescribe las rutas hacia `index.html` para Vercel.

## 8. Ejercicios para practicar

Sin mirar las respuestas, elegí un archivo real y explicá:

1. Un componente, una prop y un estado. ¿Cuál es la diferencia?
2. Un `map`, un `key` y un renderizado condicional. ¿Para qué sirve cada uno?
3. Un formulario controlado, su evento y una validación.
4. Una solicitud asíncrona: dónde empieza, qué espera y qué se muestra si falla.
5. Una ruta de la SPA y un endpoint de la API. ¿Por qué no son lo mismo?
6. Dónde se guarda el token, cómo se envía y quién debe verificar los permisos.
7. Una variable CSS y dos lugares donde una pieza visual se reutiliza.
8. Una clase responsive y qué ocurre al cambiar el tamaño de pantalla.

**Consejo para responder:** empezá por la definición general, señalá el ejemplo concreto y explicá qué hace en este proyecto. No compartas contraseñas ni tokens durante la demostración.
