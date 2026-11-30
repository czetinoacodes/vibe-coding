# Natural Craft

Landing page para Natural Craft, un emprendimiento de joyería artesanal hecha a mano en Santa Ana, El Salvador. El proyecto se construyó paso a paso con ayuda de una inteligencia artificial (Claude), usando la técnica de Vibe Coding.

Este documento explica qué contiene el proyecto, cómo ejecutarlo y cómo fue el proceso de trabajo con la IA: los prompts principales y las iteraciones que se hicieron.

## 1\. Descripción del proyecto

La página presenta la marca y sus productos. Está pensada primero para celulares y también se adapta a pantallas grandes. Todo el texto está en español.

Secciones de la página:

1. Hero: pantalla completa con el logo, un título, una descripción y un botón. Tiene un video de fondo y una imagen de respaldo.  
2. Colección: cuatro categorías (anillos, collares, aretes y brazaletes) con imagen redondeada y nombre.  
3. Funciones: dos bloques con video y texto en forma de zigzag. El primero habla de que el negocio es hecho en Santa Ana. El segundo habla de los medios de pago y los envíos a todo el país.  
4. Testimonios: tres tarjetas con opiniones de clientas.  
5. Llamado a la acción final: título grande y botón sobre el video del hero.  
6. Footer: nombre de la marca y enlaces a TikTok e Instagram.

Cada sección aparece con un efecto de fade-in al hacer scroll.

## 2\. Tecnologías usadas

- Next.js 16 con App Router  
- TypeScript  
- Tailwind CSS 4 (configurado en `app/globals.css`, sin archivo `tailwind.config.js`)  
- lucide-react para los íconos  
- Fuentes de Google con `next/font`: Instrument Serif para los títulos e Inter para el texto  
- Despliegue en Vercel, conectado a un repositorio de GitHub

No se agregaron otras librerías.

## 3\. Estructura del proyecto

```
natural-craft/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Coleccion.tsx
│   ├── FondoVideo.tsx
│   ├── Footer.tsx
│   ├── Funciones.tsx
│   ├── LlamadoFinal.tsx
│   ├── Reveal.tsx
│   └── Testimonios.tsx
├── public/
│   ├── videos/
│   │   ├── hero.mp4
│   │   ├── funcion-1.mp4
│   │   └── funcion-2.mp4
│   ├── hero.jpg
│   ├── logo.png
│   ├── icono.ico
│   ├── anillos.png
│   ├── collares.png
│   ├── aretes.png
│   └── brazaletes.png
└── package.json
```

El único componente que usa `"use client"` es `Reveal.tsx`, porque necesita `useState`, `useEffect` y `IntersectionObserver`. Los demás son componentes de servidor.

## 4\. Cómo ejecutarlo

1. Instalar las dependencias:

```
npm install
```

2. Iniciar el servidor de desarrollo:

```
npm run dev
```

3. Abrir `http://localhost:3000` en el navegador.

Para probar la versión de producción:

```
npm run build
npm run start
```

---

# Documento de proceso de Vibe Coding

## 5\. Introducción

Para este proyecto trabajé con Claude como asistente. Yo escribía lo que quería en español, la IA me devolvía el código y yo lo probaba en mi computadora. Cuando algo no se veía bien o daba error, se lo decía y me daba una nueva versión.

Las reglas que fijé desde el inicio fueron estas:

- Usar Next.js 16, TypeScript y Tailwind CSS 4, sin cambiar el proyecto.  
- No crear `tailwind.config.js` ni `postcss.config`.  
- No agregar librerías nuevas.  
- Recibir los archivos completos, con la ruta como título.  
- En los cambios siguientes, recibir solo los archivos que cambian.  
- Todo el texto de la página en español.  
- Diseño responsive, pensado primero para móvil.

Tener estas reglas escritas desde el principio ayudó a que las respuestas fueran más ordenadas y fáciles de copiar al proyecto.  
Para comenzar, se utilizó Gemini para obtener ideas, junto a Pinterest, sobre colores, formatos, y referencias de landing pages para un negocio enfocado en la venta de joyería artesanal. Tal cual en la guía, se tomaron referencias, modificando la idea de la landing page, y enfocándose al negocio real. Al ya tener una idea concreta, se indicaron los siguientes prompts a Claude:

## 6\. Prompts principales

A continuación están los prompts más importantes, tal como los escribí.

### Prompt 1: construcción del hero

> Eres un desarrollador frontend senior experto en diseño web. Vamos a construir una landing page paso a paso.  
>   
> Proyecto (no lo cambies)  
> 

> - Next.js 16 con App Router, TypeScript y Tailwind CSS 4\.  
> - Tailwind 4 se configura en app/globals.css con @import "tailwindcss" y @theme. NO crees tailwind.config.js ni postcss.config.  
> - Fuentes con next/font/google en app/layout.tsx, ocupa un Modern Seriff para los títulos y un Montserrat para el texto secundario  
> - Íconos con lucide-react (ya instalado).  
> - Imágenes y videos en la carpeta public/ (por ejemplo /hero.jpg).  
> - Si un componente usa useState, useEffect o eventos del navegador, va en su propio archivo con "use client" al inicio.

>   
> Reglas para tus respuestas  
> 

> - Entrega archivos COMPLETOS, con la ruta como título (ej: app/page.tsx).  
> - En los cambios siguientes, entrega solo los archivos que cambian.  
> - No agregues librerías nuevas.  
> - Todo el texto de la página en español.  
> - Diseño responsive, pensado primero para móvil.

>   
> Primera tarea: el hero Construye el hero de "Natural Craft", una app de joyería artesanal.  
> 

> - La imagen 1 es el diseño: respeta la posición de cada elemento.  
> - La imagen 2 es el fondo (/hero.jpg): que cubra todo el hero.  
> - Títulos con Instrument Serif y texto con Inter.  
> - El hero ocupa toda la altura de la pantalla.

>   
> Entrega app/layout.tsx, app/globals.css y app/page.tsx.

### Prompt 2: logo

> Te comparto el logo en png, dame nuevamente el archivo completo, ya con la nueva modificación del logo (ya tengo la imagen del logo en PNG en la carpeta public)

### Prompt 3: video de fondo

> Agrega el video public/videos/hero.mp4 como fondo del hero, encima de la imagen /hero.jpg (la imagen queda de respaldo mientras carga el video). El video lleva autoPlay, muted, loop y playsInline. No pongas ningún overlay de color encima del video.

### Prompt 4: problema de legibilidad

> No se logra leer el texto por el contraste de colores. Haz que el fondo sea blanco, y que el video tenga una transparencia lo suficiente para que el texto del encabezado se logre leer.

### Prompt 5: resto de la landing

> Ahora construye el resto de la landing, con el mismo estilo:  
> 

> 1. Primer bloque: UN encabezado que diga "Explora nuestra colección", centrado, y debajo, 4 imagenes en fila horizontalmente, con espaciado de por medio, con redondeado, y un texto correspondiente a: Imagen 1: "Anillos", Imagen 2: "Collares", Imagen 3: "Aretes", Imagen 4: "Brazaletes". Toma la imagen que te comparto como referencia. Los nombres de las imagenes son correspondientes al texto: "anillos.png", "collares.png", "aretes.png", "brazaletes.png".  
   >   
> 2. Funciones en zigzag: 2 bloques con un video a un lado y título, texto. El segundo bloque, invertido. El primer bloque, tiene como titulo "Hecho en Santa Ana, El Salvador", y la descripción que describa los detalles de un emprendimiento por manos santanecas. El segundo bloque, que tenga como información los medios de pago (contra entrega, transferencia, o chivo wallet), y que se hacen envíos a todo el país. Videos: /videos/funcion-1.mp4 y /videos/funcion-2.mp4. Sin caja ni fondo detrás del texto.  
   >   
> 3. Testimonios: 3 tarjetas con borde sutil y fondo translúcido, con nombre y ciudad de El Salvador. Que la opinión se vea muy real, autentica, con un público objetivo femenino de 18-29 años, imitando la forma de escribir, con emojis y muy femenino.  
   >   
> 4. Llamado a la acción final con el video del hero de fondo, un título grande y un botón.  
   >   
> 5. Un footer simple, con redes sociales: tiktok: [https\://www\.tiktok.com/@naturalcraft\_sv](https://www.tiktok.com/@naturalcraft_sv), instagram: [https\://www\.instagram.com/naturalcraft\_sv](https://www.instagram.com/naturalcraft_sv)  
   >   
> 6. Que cada sección aparezca con un fade-in suave al hacer scroll, con un componente "use client" que use IntersectionObserver, sin librerías.

>   
> Entrega solo los archivos que cambian o se crean.

### Otros mensajes de apoyo

Además de los anteriores, hice mensajes cortos para corregir o aclarar:

- Envié las imágenes que faltaban (el mockup y el fondo del hero), porque la primera vez no se adjuntaron.  
- Envié la imagen de referencia de la colección, que también faltaba.  
- Pegué el error "The default export is not a React Component in /page".

## 7\. Iteraciones realizadas

### Iteración 1: primer hero sin las imágenes

Pedí el hero, pero olvidé adjuntar las imágenes. La IA me avisó que no las veía y construyó una versión de prueba con un menú de navegación arriba, un título y dos botones. También me avisó de un problema en mi prompt: pedí dos tipos de letra distintos (Modern Serif con Montserrat, y luego Instrument Serif con Inter). La IA usó las de la tarea específica, Instrument Serif e Inter.

### Iteración 2: hero basado en el mockup

Al enviar las imágenes, la IA vio que el diseño no tenía menú de navegación. Reescribió el hero para que coincidiera: logo arriba a la izquierda, texto alineado a la izquierda, botón de color cobre y la modelo a la derecha. Quitó el menú y el indicador de scroll que había puesto antes. En móvil puso el texto abajo con un degradado, y en escritorio lo centró verticalmente.

### Iteración 3: logo en PNG

Como el logo original era texto, la IA había usado una letra cursiva de reemplazo. Luego envié el `logo.png`. La IA revisó el archivo y encontró que tenía fondo transparente pero era un cuadrado de 1080 por 1080 con mucho margen vacío. Para que se viera del tamaño correcto, lo recortó usando CSS, sin modificar el archivo original.

### Iteración 4: video de fondo

Pedí el video encima de la imagen, con la imagen como respaldo mientras cargaba. La IA agregó la etiqueta `video` con autoPlay, muted, loop y playsInline, y quitó los degradados de color. Me advirtió que en celular el texto podía quedar sobre el cuerpo de la modelo y que convenía que el video pesara poco.

### Iteración 5: problema de legibilidad

Al probarlo, el texto no se leía bien sobre el video. Pedí fondo blanco y que el video fuera transparente. La IA puso el fondo del hero en blanco y metió la imagen y el video dentro de un mismo contenedor con 40 por ciento de opacidad. Lo hizo en un solo contenedor para que la imagen no se viera a través del video. La opacidad se puede ajustar cambiando una sola clase.

### Iteración 6: error de la página

Me apareció el error "The default export is not a React Component in /page". La IA explicó que significa que Next.js no encontró el componente principal en `app/page.tsx` y dio las causas más comunes: archivo vacío o incompleto, marcas de código pegadas por error, dos archivos de página para la misma ruta, o caché de la carpeta `.next`. También indicó cómo revisar cada una.

### Iteración 7: resto de la landing

Pedí todas las secciones restantes. Primero me faltó adjuntar la imagen de referencia de la colección. La IA hizo una versión estándar y avisó que no la había visto. Dividió el trabajo en componentes dentro de la carpeta `components`: `Coleccion`, `Funciones`, `Testimonios`, `LlamadoFinal`, `Footer`, `FondoVideo` y `Reveal`. Hizo `FondoVideo` para reutilizar el fondo en el hero y en el llamado a la acción. El efecto de aparición lo hizo en `Reveal`, el único componente con `"use client"`.

La IA también hizo estas observaciones:

- Los testimonios eran textos de ejemplo y se deben cambiar por opiniones reales antes de publicar.  
- El botón final se enlazó a Instagram porque era el único canal de contacto conocido.  
- Los íconos de redes sociales se hicieron con SVG propio, para no agregar librerías.

### Iteración 8: ajuste de la colección con la referencia

Cuando por fin envié la imagen de referencia, la IA rehízo solo `components/Coleccion.tsx`. Cambió las tarjetas para que fueran más anchas que altas, puso el nombre sobre la imagen con un degradado oscuro suave abajo y agregó una flecha junto al nombre.

## 8\. Resumen de lo aprendido

- Dar reglas claras al inicio (tecnologías, formato de entrega, idioma) hace que las respuestas sean más ordenadas.  
- Adjuntar bien las imágenes de referencia ahorra pasos. Varias veces tuve que enviarlas de nuevo porque se me olvidaron.  
- Probar cada cambio antes de pedir el siguiente me permitió encontrar problemas rápido, como el texto que no se leía sobre el video.  
- Los errores se pueden pegar completos en el chat. Con el mensaje y la línea del error, la IA puede explicar la causa.  
- Es importante revisar lo que la IA genera. Por ejemplo, los testimonios son inventados y hay que cambiarlos por opiniones reales.  
- Pedir solo los archivos que cambian hace más fácil actualizar el proyecto sin romper lo que ya funcionaba.

