# Real-Time Chat Multi-Framework (React + Vue 3)

Aplicación de chat en tiempo real que conecta dos aplicaciones construidas en diferentes frameworks (**React** y **Vue 3**) a un mismo servidor de WebSockets.

## Requisitos

- Node.js (v18+)
- Git

## Instalación y Ejecución

> Se recomienda abrir 3 terminales independientes para cada servicio.

### 1. Servidor (Backend)
```bash
cd server
npm install
node index.js
```
El servidor estará disponible en: `http://localhost:3001`

### 2. Aplicación React
```bash
cd react-chat
npm install
npm run dev
```

### 3. Aplicación Vue
```bash
cd vue-chat
npm install
npm run dev
```

## Eventos del Socket (Protocolo)

* `connect`: Establece la conexión inicial y actualiza el indicador de estado.
* `disconnect`: Maneja la pérdida de conexión y notifica al usuario.
* `message` (emit): Envía un objeto con `userName` y `text` al servidor.
* `message` (on): Recibe mensajes en tiempo real para actualizar el historial.

## Tecnologías utilizadas

* **React 18**: Framework frontend con Hooks y componentes funcionales.
* **Vue 3**: Framework frontend utilizando Composition API (`<script setup>`).
* **TypeScript**: Tipado estricto para modelos de datos y servicios.
* **Socket.io**: Comunicación bidireccional basada en eventos.
* **Zustand**: Manejo de estado ligero para la aplicación React.
* **Pinia**: Store oficial y modular para la aplicación Vue.
* **Vite**: Herramienta de construcción de próxima generación para el desarrollo.
* **Lucide Icons**: Set de iconos para indicadores de estado.

## Decisiones Técnicas y Arquitectura

1. **Arquitectura desacoplada**: Se implementó un `SocketService` independiente en ambos proyectos para separar la lógica de comunicación de la interfaz de usuario.
2. **Manejo de Memoria**: Se implementó la limpieza de *listeners* (`socket.off`) en los ciclos de vida de los componentes para evitar fugas de memoria y ejecuciones duplicadas.
3. **Bonus Implementados**:
   - ✅ **TypeScript**: Tipado completo en servicios y estados.
   - ✅ **Reconexión automática**: Configurada en el cliente de Socket.io.
   - ✅ **Scroll automático**: Implementado mediante `useRef` (React) y `watch/nextTick` (Vue).
   - ✅ **Persistencia Local**: Los mensajes y el nombre de usuario se mantienen tras recargar la página mediante `localStorage`.
   - ✅ **Avatar Dinámico**: Generación automática de avatares únicos basados en el nombre de usuario utilizando la API de DiceBear.

## 📝 Notas de Uso

- **Persistencia:** El sistema utiliza `localStorage` para almacenar las llaves `chat-user` (nombre de usuario) y `chat-messages` (historial de mensajes). Esto permite que la sesión no se pierda al recargar el navegador.
- **Prueba Multi-Framework:** Para validar el tiempo real, se recomienda abrir la aplicación de **React** y la de **Vue** en ventanas paralelas. Cualquier mensaje enviado desde una se reflejará instantáneamente en la otra con su respectivo avatar dinámico.
- **Avatares:** Los avatares se generan mediante un "seed" basado en el nombre de usuario; al editar el nombre, el avatar se actualiza automáticamente para reflejar la nueva identidad.

## Autor

- Nombre: José Clavijo
- GitHub: jclavijod
