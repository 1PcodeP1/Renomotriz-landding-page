# Renomotriz - Auto Servicio Web

Una Landing Page moderna y premium para el centro de servicio automotriz **Renomotriz**, desarrollada en **React** y construida con **Vite**. Diseñada con un enfoque especial en la estética, la conversión de usuarios y una experiencia fluida (UX/UI).

## 🌟 Características Principales

*   **Estética Premium (Glassmorphism):** Componentes con efecto de cristal esmerilado, bordes suaves y paletas de alto contraste.
*   **Modo Oscuro Inteligente Automático:** El sitio web detecta la hora local del dispositivo. Entre las 18:00 y las 6:00, el modo oscuro se activa por defecto de forma dinámica sin que el usuario tenga que hacer nada.
*   **Integración de Reservas (Cal.com):** Botones de "Reserva Ahora" integrados con el SDK de Cal.com, lo que despliega un calendario modal directamente en la página para no romper el flujo del usuario.
*   **Smart Navbar (Header Inteligente):**
    *   **Auto-Aparición:** Si estás haciendo scroll hacia abajo el menú se oculta para dar espacio, pero si **dejas de mover la pantalla por 800ms**, el menú reaparece para facilitar la navegación.
    *   **Botón Dinámico:** El botón de "Reserva Ahora" en el header solo aparece cuando el usuario ya ha pasado el botón principal del "Hero", ajustando suavemente el resto de enlaces de la barra.
*   **Navegación Móvil Popover:** Un menú lateral responsivo que se expande directamente desde el icono de hamburguesa, con efectos de opacidad y escala.
*   **Botón Flotante de WhatsApp:** Un CTA constante en la esquina inferior derecha. Incluye lógica de *IntersectionObserver* para desaparecer automáticamente cuando el usuario llega al pie de página (Footer), evitando superposiciones molestas.
*   **Contacto Interactivo:** Las pastillas de información del Footer conectan directamente con:
    *   **WhatsApp Web/App** mediante enlaces `wa.me`.
    *   **Correos electrónicos** mediante enlaces `mailto`.
    *   **Google Maps** enviando al usuario directamente a la aplicación de mapas con la dirección pre-cargada.

## 💻 Tecnologías Utilizadas

*   **Frontend:** React (Hooks: `useState`, `useEffect`, `useRef`, `forwardRef`).
*   **Estilos:** CSS Modules puros y variables nativas CSS (sin frameworks como Tailwind) para un control estricto del *Glassmorphism* y las animaciones (`cubic-bezier`).
*   **Integraciones de Terceros:** `@calcom/embed-react` para las citas.
*   **Build Tool:** Vite.

## 🚀 Instalación y Uso

1.  **Clona o descarga** este repositorio.
2.  Abre una terminal en el directorio raíz del proyecto.
3.  Instala las dependencias:
    ```bash
    npm install
    ```
4.  Levanta el servidor de desarrollo local:
    ```bash
    npm run dev
    ```
5.  Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

## 📅 Cómo Configurar Cal.com (Reservas)

Actualmente, el sistema de reservas está utilizando un enlace de demostración (`rick/15min`). Cuando estés listo para usar tu propia cuenta de Cal.com, sigue estos pasos:

1.  **Crea tu evento:** Ingresa a [Cal.com](https://cal.com/), crea tu cuenta y configura tu evento (ej. "Revisión General").
2.  **Obtén tu enlace (Slug):** Copia la ruta de tu evento. Generalmente tiene el formato `tu-usuario/nombre-del-evento` (ejemplo: `renomotriz/revision`).
3.  **Actualiza el código:** Abre tu editor de código y reemplaza `"rick/15min"` por tu nuevo enlace en los siguientes dos archivos:
    *   `src/components/Hero.jsx` (Línea donde dice `data-cal-link="rick/15min"`)
    *   `src/components/Navbar.jsx` (Línea donde dice `data-cal-link="rick/15min"`)
4.  **Ajustes Opcionales:** Si deseas cambiar el diseño del calendario (por ejemplo a vista semanal en lugar de mensual), puedes modificar el atributo `data-cal-config='{"layout":"month_view"}'` en esos mismos botones.

## 📝 Notas de Mantenimiento

*   **Horarios del Tema:** La lógica del tema (Dark/Light) se encuentra documentada y auto-gestionada en el componente `App.jsx`. No depende del `localStorage` para evitar que el navegador quede "atascado" en preferencias antiguas.
