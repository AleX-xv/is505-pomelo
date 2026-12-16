# Pomelo · Control de proyectos y horas

Adaptación educativa de código abierto con interfaz web, API de Node.js y base de datos PostgreSQL de Supabase. Se conserva la licencia [MIT](LICENSE) del [proyecto original D-henrique/pomelo](https://github.com/D-henrique/pomelo/tree/4227817baa7d80aea788021852c1542aa0b5fbac).


## Aplicación

La versión de partida para el examen está en la rama examen. La aplicación incluye un formulario web, una API de Node.js 24 y el script de base de datos de la carpeta supabase/migrations. Usa un proyecto de Supabase propio y vacío. Las tablas están en el esquema pomelo.

La configuración del servidor requiere SUPABASE_URL y SUPABASE_PUBLISHABLE_KEY, que pueden definirse en .env.local para la ejecución local. Usa la clave publicable y conserva las claves fuera de Git. Los scripts de npm test, build y start permiten probar, compilar y servir la aplicación. El puerto predeterminado es el 3000.

## Datos

GET y PUT en /api/workspace consultan y guardan datos a través de la API de Supabase. El servidor valida las reglas de cada aplicación y envía una clave de espacio derivada de una cookie aleatoria. PostgreSQL aplica el control de acceso por filas, verifica las relaciones entre tablas y usa una revisión para evitar sobrescrituras. Cada navegador conserva su propio espacio. Prueba el guardado y la lectura desde el mismo navegador y dirección.

Usa únicamente datos ficticios. La separación de las sesiones de demostración no sustituye la autenticación de usuarios de un servicio real.

## Pruebas y ejecución

```sh
npm ci
npm test
npm run build
npm start
```

Abre http://localhost:3000. En un proyecto Supabase vacío, aplica la migración de `supabase/migrations/` y configura `SUPABASE_URL` y `SUPABASE_PUBLISHABLE_KEY` en `.env.local`. Las sesiones guardan el identificador del proyecto en `pomelo.sessions."projectId"`. La clave foránea usa también `space` para que cada sesión pertenezca a un proyecto de su mismo espacio.

## Presupuesto de horas

Al registrar una sesión, la tarjeta del proyecto calcula las horas utilizadas y muestra el tiempo que queda, si se agotó el presupuesto o por cuánto se excedió. Con un presupuesto de 2 h, una sesión de 90 min muestra 75 % y «Quedan 30 min». Una segunda sesión de 60 min eleva el uso a 125 % y muestra «Exceso de 30 min».

## Docker

```sh
docker build -t is505-pomelo .
docker run -d --name is505-pomelo --env-file .env.local -p 3001:3000 is505-pomelo
docker restart is505-pomelo
```

Crea un proyecto y registra una sesión desde http://localhost:3001. Después de reiniciar el contenedor, recarga en ese mismo navegador y dirección para comprobar que la sesión sigue guardada en Supabase.

## Integración y despliegue continuos

Cada push ejecuta las pruebas y la compilación en GitHub Actions. Para publicar en Vercel, importa el repositorio, selecciona `main` como rama de producción y configura las mismas dos variables en el entorno de producción. Vercel ejecuta `npm test && npm run build` en cada despliegue. Si las pruebas fallan, el comando sale con error y Vercel conserva la versión publicada anteriormente.
