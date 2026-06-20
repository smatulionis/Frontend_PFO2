# Prompt Engineering en Agentes de IA

Repositorio correspondiente a la PFO 2 de la materia Frontend, con una portada unificada y dos sitios web generados de forma independiente por distintos agentes de IA.

## Datos del estudiante

- Nombre y apellido: **Sebastián Ezequiel Matulionis**
- Carrera: **Tecnicatura en Desarrollo de Software**
- Materia: **Desarrollo de Sistemas Web (Frontend)**
- Comisión: **E**

## Deploy unificado

Link de Vercel:

- **(https://frontend-pfo-2.vercel.app/)**

## Prompt exacto utilizado

```text
Actúa como un desarrollador Frontend Senior especializado en HTML5, CSS3, JavaScript y diseño de Landing Pages modernas.

## Objetivo

Generar una Landing Page profesional, completamente funcional y visualmente atractiva para una empresa ficticia llamada "Soluciones Web", dedicada al desarrollo de software y transformación digital para empresas.

## Tecnologías obligatorias

* HTML5
* CSS3
* JavaScript Vanilla (sin frameworks)

## Estructura del proyecto

Generar el proyecto dividido en los siguientes archivos:

* index.html
* styles.css
* script.js

El archivo HTML debe vincular correctamente los archivos CSS y JavaScript.

## Requisitos generales

* No utilizar librerías externas ni frameworks.
* El diseño debe ser responsive y adaptarse correctamente a dispositivos móviles, tablets y escritorio.
* Utilizar buenas prácticas de accesibilidad y semántica HTML.
* Mantener una estructura clara, organizada y comentada.
* Aplicar una estética moderna, profesional y tecnológica.
* Utilizar una paleta de colores coherente y tipografía atractiva.
* Incorporar efectos visuales mediante CSS (hover, transiciones, sombras, animaciones suaves, etc.).
* Utilizar JavaScript para agregar interactividad a la interfaz.

## Funcionalidades JavaScript

Implementar al menos las siguientes funcionalidades:

1. Menú de navegación responsive para dispositivos móviles.
2. Desplazamiento suave (smooth scrolling) al navegar entre secciones.
3. Animaciones o efectos visuales al interactuar con botones o elementos destacados.
4. Validación básica del formulario de contacto del lado del cliente.

## Estructura obligatoria

### 1. Header

Debe incluir:

* Logo o nombre de la empresa.
* Menú de navegación horizontal.
* Enlaces a:

  * Inicio
  * Nosotros
  * Servicios
  * Testimonios
  * Contacto

### 2. Hero Section

Debe incluir:

* Título principal impactante.
* Subtítulo descriptivo.
* Botón Call To Action (CTA) destacado.
* Diseño visual atractivo.

### 3. Sobre Nosotros

Debe incluir:

* Descripción de la empresa.
* Misión o propuesta de valor.
* Texto persuasivo orientado a clientes potenciales.

### 4. Servicios

Debe incluir al menos tres servicios presentados mediante tarjetas (cards):

* Desarrollo Web
* Aplicaciones Móviles
* Consultoría Tecnológica

Cada tarjeta debe contener:

* Título
* Breve descripción
* Elemento visual representativo

### 5. Testimonios

Debe incluir al menos tres testimonios ficticios de clientes.

Cada testimonio debe mostrar:

* Nombre del cliente
* Cargo o empresa
* Opinión positiva

### 6. Formulario de Contacto

Debe contener:

* Nombre
* Correo electrónico
* Mensaje
* Botón Enviar

El formulario no requiere backend, pero debe incluir validación básica mediante JavaScript.

### 7. Footer

Debe incluir:

* Copyright
* Enlaces a redes sociales:

  * Facebook
  * Instagram
  * LinkedIn
  * X (Twitter)

## Requisitos de calidad

Antes de generar la respuesta, verificar que:

* Todas las secciones solicitadas estén presentes.
* El código HTML sea válido.
* El CSS se encuentre completamente separado en el archivo styles.css.
* El JavaScript se encuentre completamente separado en el archivo script.js.
* El diseño sea responsive.
* No existan errores de sintaxis.
* Los archivos estén correctamente conectados entre sí.

## Formato de salida

Generar la respuesta en tres bloques claramente separados:

1. index.html
2. styles.css
3. script.js

Mostrar el contenido completo de cada archivo listo para copiar y ejecutar.
```

## Capturas de pantalla

Agregar aquí las capturas finales de ambos sitios generados.

### Sitio 1

![Captura del sitio generado con Cursor](./assets/capturas/agente-cursor1.png)

![Captura del sitio generado con Cursor](./assets/capturas/agente-cursor2.png)

![Captura del sitio generado con Cursor](./assets/capturas/agente-cursor4.png)

![Captura del sitio generado con Cursor](./assets/capturas/agente-cursor3.png)

![Captura del sitio generado con Cursor](./assets/capturas/agente-cursor5.png)

### Sitio 2

![Captura del sitio generado con Claude](./assets/capturas/agente-claude1.png)

![Captura del sitio generado con Claude](./assets/capturas/agente-claude2.png)

![Captura del sitio generado con Claude](./assets/capturas/agente-claude3.png)

![Captura del sitio generado con Claude](./assets/capturas/agente-claude4.png)

![Captura del sitio generado con Claude](./assets/capturas/agente-claude5.png)

## Estructura del proyecto

- `index.html`: portada unificada con acceso al prompt y a los dos sitios.
- `prompt.html`: muestra el prompt utilizado.
- `agente-cursor/`: sitio generado con Cursor.
- `agente-claude/`: sitio generado con Claude.
