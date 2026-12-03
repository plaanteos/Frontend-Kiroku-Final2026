# Preguntas para defender el frontend de Kiroku

Guía de práctica para la exposición y el examen escrito. Son **preguntas posibles**, no una lista oficial del profesor. Las respuestas describen el código del frontend de este proyecto.

Como apoyo, también podés consultar la [guía práctica de cambios](./GUIA_PRACTICA_FRONTEND.md). El enunciado del final pide, entre otras cosas, una SPA responsive, comunicación con el backend, validaciones, retroalimentación visual, autenticación JWT y documentación.

## 1. Para comenzar la exposición

### 1. ¿Qué es Kiroku y qué hace el frontend?

Kiroku permite explorar animes, administrar una biblioteca personal, escribir reseñas y consultar estadísticas. El frontend muestra las pantallas, recibe las acciones del usuario y se comunica con la API del backend para consultar o modificar datos.

### 2. ¿Qué es una SPA?

Una *Single Page Application* es una aplicación que carga una página principal y actualiza la interfaz en el navegador cuando el usuario navega. En Kiroku, React cambia las vistas sin pedir un documento HTML nuevo para cada sección.

### 3. ¿Qué tecnologías usa este frontend?

**React** construye la interfaz con componentes; **Vite** ejecuta el servidor de desarrollo y genera la compilación; **Tailwind CSS** aporta clases de estilo; **Lucide React** aporta íconos; y `fetch` realiza solicitudes HTTP.

### 4. ¿Qué diferencia hay entre frontend y backend?

El frontend se ejecuta en el navegador y se ocupa de la interfaz. El backend recibe solicitudes, aplica reglas y permisos y accede a la base de datos. El frontend no se conecta directamente a MongoDB.

### 5. ¿Cómo explicaría la organización del proyecto?

> «`App.jsx` coordina las vistas. Las vistas muestran secciones, los componentes reúnen piezas visuales reutilizables, los hooks organizan estado y lógica, y el servicio API comunica el frontend con el backend».

| Carpeta o archivo | Responsabilidad |
| --- | --- |
| [`src/main.jsx`](../src/main.jsx) | Monta la aplicación React en el documento. |
| [`src/App.jsx`](../src/App.jsx) | Coordina navegación, vistas, sesión, biblioteca y ficha. |
| [`src/views`](../src/views) | Pantallas como catálogo, biblioteca y perfil. |
| [`src/components`](../src/components) | Piezas visuales compartidas o específicas de una sección. |
| [`src/hooks`](../src/hooks) | Estado y lógica reutilizable. |
| [`src/services/api.js`](../src/services/api.js) | Solicitudes HTTP a la API. |
| [`src/index.css`](../src/index.css) | Variables visuales y estilos globales. |

## 2. Componentes y React

### 6. ¿Qué es React?

Es una biblioteca de JavaScript para construir interfaces. Permite dividir la pantalla en componentes y actualizar lo que se muestra cuando cambian los datos.

### 7. ¿Qué es un componente?

Es una pieza de interfaz definida como función. Por ejemplo, [`AnimeCard.jsx`](../src/components/anime/AnimeCard.jsx) reúne la portada, calificación, géneros y acciones de una tarjeta.

### 8. ¿Por qué separaron componentes?

Para evitar repetir una misma implementación, identificar responsabilidades y facilitar cambios. Si modifico `AnimeCard`, cambia la estructura de todas las tarjetas que lo usan.

### 9. ¿Todo `div` o botón debe ser un componente?

No. Conviene extraer piezas con un propósito compartido o una responsabilidad clara. Un elemento simple que solo se usa una vez puede quedar como JSX normal. Tampoco significa que ya no quede ninguna repetición en todo el proyecto.

### 10. ¿Cuál es la diferencia entre componente y vista?

Una vista representa una sección completa, como [`CatalogView.jsx`](../src/views/CatalogView.jsx). Puede contener varios componentes, como `AnimeCard`, para construir la pantalla.

### 11. ¿Qué es JSX?

Es la sintaxis que usamos en React para describir la interfaz con etiquetas parecidas a HTML dentro de JavaScript:

```jsx
<AnimeCard anime={anime} onOpenDetail={onOpenDetail} />
```

### 12. ¿Qué es una prop?

Es un dato o una función que un componente recibe de otro. En el ejemplo anterior, `anime` contiene la información a mostrar y `onOpenDetail` es la acción para abrir la ficha.

### 13. ¿Cómo se crean muchas tarjetas sin copiar el código?

En [`CatalogView.jsx`](../src/views/CatalogView.jsx), `animes.map(...)` recorre los resultados y crea un `AnimeCard` por cada anime, pasando sus datos como props.

### 14. ¿Para qué sirve `key` en un `map`?

Ayuda a React a identificar cada elemento de una lista cuando esta cambia. En el catálogo se usa `anime._id` como clave.

### 15. ¿Qué hace `useState`?

Guarda un estado que puede cambiar y provocar una nueva renderización. Por ejemplo, el catálogo guarda con `useState` los filtros, resultados y estado de carga.

### 16. ¿Qué hace `useEffect`?

Permite ejecutar efectos relacionados con el componente, como cargar datos o agregar un listener. Por ejemplo, el catálogo vuelve a consultar resultados cuando cambian sus filtros. Cuando corresponde, un efecto también puede devolver una función de limpieza.

### 17. ¿Qué es un hook personalizado?

Es una función que organiza lógica usando hooks de React. Por ejemplo, [`useLibrary.js`](../src/hooks/useLibrary.js) administra el mapa de animes en la biblioteca y la acción de agregarlos.

### 18. ¿Para qué sirven `import` y `export`?

`export` permite que un archivo exponga una función o componente; `import` permite usarlo desde otro. Una ruta de importación indica dónde está el archivo, **no es una URL del navegador**.

## 3. Rutas y navegación

### 19. ¿Dónde están las rutas del frontend?

En el objeto `routes` de [`useNavigation.js`](../src/hooks/useNavigation.js). Por ejemplo, `catalogo` corresponde a `/catalogo`. Después [`App.jsx`](../src/App.jsx) selecciona la vista según `activeNav`.

### 20. ¿Usan React Router?

No. Usan la API de historial del navegador: `history.pushState` cambia la URL y el evento `popstate` actualiza la vista al usar atrás o adelante.

### 21. ¿Qué sucede en `/` o en una URL desconocida?

`/` abre el catálogo. Una ruta no reconocida se resuelve como `404` y `App.jsx` muestra [`NotFoundView.jsx`](../src/views/NotFoundView.jsx).

### 22. ¿Qué diferencia hay entre `/catalogo` y `/api/animes`?

`/catalogo` es una **ruta del frontend** que identifica una pantalla. `/api/animes` es una **ruta del backend** a la que el frontend hace una solicitud para obtener o administrar datos.

### 23. ¿Por qué hay un archivo `vercel.json`?

En [`vercel.json`](../vercel.json) se configura una reescritura hacia `index.html`, necesaria para que, al abrir directamente una ruta de la SPA en Vercel, React pueda resolver qué pantalla mostrar.

## 4. Backend, sesión y errores

### 24. ¿Dónde está la comunicación con la API?

En [`src/services/api.js`](../src/services/api.js). Sus funciones, como `getAnimes` y `crearResena`, llaman al helper `apiRequest`, que usa `fetch`.

### 25. ¿Qué ocurre al cargar el catálogo?

[`CatalogView.jsx`](../src/views/CatalogView.jsx) ejecuta `cargarCatalogo`; esta función prepara filtros y paginación, llama a `kirokuApi.getAnimes` y guarda la respuesta en estado. React muestra una tarjeta por resultado.

### 26. ¿Cómo se envían los filtros?

El catálogo construye parámetros con `URLSearchParams`, como `genero`, `estado`, `pagina` y `limite`, y los agrega a la solicitud de animes. El backend procesa la consulta y devuelve los resultados.

### 27. ¿Qué es una operación asíncrona?

Es una operación cuyo resultado llega después, como una solicitud HTTP. `async` y `await` permiten esperar la respuesta sin bloquear la interfaz como lo haría una operación síncrona.

### 28. ¿Cómo se informa que algo está cargando?

Con estados como `loading`: el catálogo muestra “Cargando catálogo...”. En otras operaciones se muestra texto como “Publicando...” o se deshabilita temporalmente el botón correspondiente. La implementación depende de cada vista.

### 29. ¿Qué validaciones se hacen antes de enviar datos?

Por ejemplo, los formularios usan atributos como `required`, tipo `email` y límites de longitud; el selector de puntuación va de 1 a 10. Estas validaciones ayudan al usuario, pero el backend también debe validar los datos.

### 30. ¿Qué ocurre al iniciar sesión?

[`ProfileView.jsx`](../src/views/ProfileView.jsx) envía correo y contraseña mediante `kirokuApi.login`. Si el backend devuelve un token, el frontend lo guarda en `localStorage` y actualiza los datos visibles del usuario.

### 31. ¿Qué es JWT y cómo se envía?

Es un token que representa la sesión. En las solicitudes, `apiRequest` lee el token guardado y, si existe, agrega `Authorization: Bearer <token>`. El backend verifica el token y decide si permite la operación.

### 32. ¿Qué es `localStorage` y qué riesgo tiene?

Es almacenamiento del navegador que persiste entre recargas. Aquí se usa, entre otras cosas, para el token y una caché de IDs de biblioteca. JavaScript de la página puede leerlo: una vulnerabilidad XSS podría exponer el token. No se debe compartir ni guardar allí información secreta adicional.

### 33. ¿Dónde se recupera o cierra la sesión?

En [`useSession.js`](../src/hooks/useSession.js). Al iniciar intenta recuperar el perfil si hay token; al cerrar sesión elimina el token y datos locales, limpia la biblioteca en pantalla y navega al catálogo.

### 34. ¿El frontend por sí solo protege la administración?

No. [`RouteGuard.jsx`](../src/components/common/RouteGuard.jsx) restringe la vista según el rol, pero el backend debe comprobar autenticación y permisos en cada operación protegida. Ocultar un botón no es seguridad suficiente.

### 35. ¿Qué significa un error 401 al iniciar sesión?

En este backend puede significar que el correo no corresponde a un usuario o que la contraseña no coincide. El frontend muestra el mensaje devuelto. No demuestra por sí solo cuál de las dos cosas falló; hay que verificar que la cuenta exista en la base configurada.

### 36. ¿Qué revisar si la API devuelve 404?

Primero comprobar la URL completa en la pestaña **Network**. La base configurada mediante `VITE_API_URL` debe apuntar a la API e incluir `/api`; por ejemplo, sin ese prefijo `/generos` no coincide con `/api/generos`. Las variables `VITE_` se incorporan al compilar: si se cambian en el hosting, hay que reconstruir o redesplegar.

### 37. ¿Puede el frontend contener contraseñas de la base de datos?

No. Las variables `VITE_` quedan disponibles en el código enviado al navegador: no son secretas. Las credenciales de MongoDB pertenecen únicamente al entorno del backend y no deben compartirse ni subirse al repositorio.

## 5. Biblioteca, reseñas y administración

### 38. ¿Cómo se agrega un anime a la biblioteca?

La tarjeta o la ficha llaman a `LibraryButton`; la acción llega a `addToLibrary` en [`useLibrary.js`](../src/hooks/useLibrary.js). Si no hay sesión, muestra un aviso. Si la hay, llama a `crearSeguimiento` y, al tener éxito, actualiza el mapa y muestra una notificación.

### 39. ¿Para qué sirve `libraryMap`?

Relaciona los IDs de animes con su presencia en la biblioteca para mostrar el botón “En biblioteca”. Es una representación local; los seguimientos persistentes los guarda y valida el backend.

### 40. ¿Dónde se controla el progreso de capítulos?

En [`LibraryView.jsx`](../src/views/LibraryView.jsx) se muestran el estado y progreso, y se solicitan cambios mediante la API. El backend aplica las reglas y guarda el seguimiento.

### 41. ¿Dónde se crean y editan reseñas?

En [`ReviewsView.jsx`](../src/views/ReviewsView.jsx). El componente compartido [`RatingInput.jsx`](../src/components/common/RatingInput.jsx) permite elegir una calificación. La vista envía la reseña al backend mediante las funciones de `api.js`.

### 42. ¿Cómo se avisa que una reseña contiene spoilers?

El formulario guarda un valor booleano y [`SpoilerBadge.jsx`](../src/components/common/SpoilerBadge.jsx) muestra el indicador correspondiente. En la ficha usa una variante compacta.

### 43. ¿Dónde están las estadísticas y rankings?

La interfaz está en [`DashboardView.jsx`](../src/views/DashboardView.jsx). Consulta los datos mediante `getRankings` y `getEstadisticasPersonales`; el backend calcula y devuelve las estadísticas. [`RankingList.jsx`](../src/components/anime/RankingList.jsx) comparte la presentación de las listas.

### 44. ¿Por qué `AdminView.jsx` es corto?

Porque coordina las pestañas y delega la presentación en paneles y la lógica en hooks: `useAdminAnime`, `useAdminGenres` y `useAdminUsers`. Los hooks permanecen activos al cambiar de pestaña.

## 6. Cambios prácticos que podría pedir el profesor

### 45. “Cambiá el fondo de toda la página”

En [`index.css`](../src/index.css), modificar `--fondo-pagina` dentro de `:root`. Los valores son rojo, verde y azul separados por espacios. Los brillos se controlan con `--brillo-azul` y `--brillo-celeste`; las tarjetas usan `--fondo-superficie`.

### 46. “Cambiá juntos el color de la estrella y el número”

En [`index.css`](../src/index.css), cambiar `--rating-star-color`, por ejemplo a `gold`. [`RatingDisplay.jsx`](../src/components/common/RatingDisplay.jsx) muestra el número junto con `RatingStar`. El selector nativo de reseñas es una excepción: contiene texto y usa el color del selector.

### 47. “Hacé que se vea completa la imagen en vez de recortada”

Cambiar `--portada-ajuste` de `cover` a `contain` en [`index.css`](../src/index.css). Afecta a los lugares que usan [`AnimeCover.jsx`](../src/components/anime/AnimeCover.jsx); `contain` puede dejar espacios libres. Los avatares y el logo no son portadas.

### 48. “Cambiá la forma de todas las tarjetas del catálogo”

Modificar las clases del contenedor en [`AnimeCard.jsx`](../src/components/anime/AnimeCard.jsx). Por ejemplo, `rounded-2xl` controla el redondeo. La vista sigue usando el mismo componente para todos sus resultados.

### 49. “Cambiá el color de las etiquetas de género”

Modificar el estilo compartido en [`GenreBadge.jsx`](../src/components/anime/GenreBadge.jsx). Sus variantes conservan diferencias de tamaño y fondo para catálogo, ficha y tabla.

### 50. “Cambiá el color de los botones principales”

Modificar la variante `primary` en [`Button.jsx`](../src/components/common/Button.jsx). Afecta a los botones que usan esa variante; **no todos los botones de la aplicación** utilizan este componente.

### 51. “Cambiá el nombre del menú, pero no la ruta”

Modificar el `label` correspondiente en [`Sidebar.jsx`](../src/components/layout/Sidebar.jsx), sin cambiar el identificador de navegación. La URL se define aparte en `useNavigation.js`.

### 52. “Cambiá la URL del catálogo”

Modificar la entrada `catalogo` de `routes` en [`useNavigation.js`](../src/hooks/useNavigation.js), y probar el menú, acceso directo y navegación atrás/adelante. La ruta anterior dejará de reconocerse salvo que se agregue explícitamente.

## 7. Práctica para el examen escrito

Intentá responder sin mirar las soluciones:

1. Explicá con tus palabras la diferencia entre una prop y un estado.
2. Escribí el recorrido desde el clic en “Ficha técnica” hasta la visualización del modal.
3. Explicá qué diferencia hay entre `GET /api/animes` y la ruta `/catalogo`.
4. Nombrá dos validaciones del frontend y explicá por qué el backend también debe validar.
5. Indicá qué archivos tocarías para cambiar el color de una puntuación y el encuadre de las portadas.
6. Explicá por qué `RouteGuard` no reemplaza la autorización del backend.

**Pistas para corregirte:**

1. La prop llega de otro componente; el estado es un valor administrado por React que puede cambiar y actualizar la interfaz.
2. `AnimeCard` llama a `onOpenDetail`; `App` conecta la acción con `useAnimeDetail`; el hook selecciona el anime y solicita detalle y reseñas; `App` renderiza `AnimeDetailModal`.
3. Una es una solicitud HTTP de datos al backend; la otra identifica una pantalla de la SPA.
4. Por ejemplo, `required` y un rango de 1 a 10. El cliente puede manipularse, por lo que el servidor debe validar de nuevo.
5. Ambos ajustes están en `src/index.css`: `--rating-star-color` y `--portada-ajuste`.
6. El navegador puede ser manipulado; solo el servidor puede hacer cumplir los permisos de sus operaciones.

## 8. Ensayo de demostración

1. Mostrar el catálogo, sus filtros y una ficha técnica.
2. Iniciar sesión con una cuenta de prueba propia, sin mostrar ni compartir contraseñas.
3. Agregar un anime a la biblioteca y mostrar su progreso.
4. Mostrar una reseña y su puntuación; explicar qué validaciones se realizan.
5. Mostrar dónde están las rutas y señalar que no son los imports.
6. Abrir `AnimeCard.jsx`, `RatingDisplay.jsx` e `index.css` y explicar qué se reutiliza.
7. Practicar un cambio visual temporal, comprobarlo y restaurarlo.
8. En la carpeta del frontend, ejecutar `npm run build` y, si se desea, `node --test tests\api.test.js tests\components.test.js`.

La compilación y las pruebas ayudan a detectar problemas, pero no reemplazan probar el frontend conectado al backend desplegado. No es necesario hacer commits para ensayar localmente.
