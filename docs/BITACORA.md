# Bitácora — TP10 YoLo

## Día 1
Separamos qué trabajo haría cada uno antes de empezar (Tomás Zapata y Gerónimo Calderón), organizando la programación, las pruebas y la documentación.

Abrimos la carpeta del proyecto en VS Code y tuvimos que marcar el espacio de trabajo como confiable para poder usar la terminal sin bloqueos.

Armamos la estructura con `app/` (`index.html`, `styles.css`, `app.js`) y `docs/`, dejando la interfaz web con los 5 botones y el visor de imagen apuntando a `/api/video`.

Preparamos el servidor de prueba en Node.js y Express en el puerto 3000 para responder a `POST /api/comando` con JSON y simular el envío continuo en `/api/video` sin depender todavía del robot físico.

Trabajamos sobre el repositorio `tp-final-rdssfw` en GitHub y subimos los avances con `git pull --no-edit`, `git add .`, `git commit` y `git push`, sumando la captura de prueba.

## Día 2
Abrimos `http://localhost:3000` en Brave con `F12` en la pestaña Red y probamos los botones, verificando que cada `fetch` a `POST /api/comando` respondiera `200` y mostrara el JSON en pantalla.

Revisamos `app/app.js` y `index.html` manteniendo los 5 comandos de movimiento del robot (`adelante`, `atras`, `izquierda`, `derecha` y `stop`), junto con el estado y el historial.

## Día 3
Acomodamos la carpeta y las dependencias de Node (`npm install`) para volver a levantar `servidor-prueba.js` sin errores de módulos faltantes y repasar la explicación para la defensa.

## Día 4
Organizamos el tablero de Trello e intentamos configurar el router para la red del proyecto.

## Día 5
Terminamos de configurar bien el router, limpiamos detalles pendientes en `README.md` y dejamos cerrada esta bitácora 