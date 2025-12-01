# 🩺 Telemed Pro – Plataforma de Telemedicina
Aplicación web moderna diseñada para facilitar la atención médica a distancia mediante funcionalidades intuitivas como citas médicas, chat clínico, recetas digitales y soporte para emergencias.

---

## 🚀 Características principales

### ✔ Inicio
Pantalla principal con acceso directo a las funciones clave: citas, recetas, chat, emergencias y perfil.

### ✔ Citas Médicas
- Solicitud y visualización de citas.
- Modal para seleccionar fecha y hora.
- Vista clara y organizada por especialidad.

### ✔ Recetas Digitales
- Lista de recetas asignadas.
- Barra de progreso para tratamientos.
- Modal informativo para detalles.

### ✔ Chat Médico
- Interfaz de mensajería directa.
- Envío y recepción de mensajes.

### ✔ Emergencias
- Botón de alerta rápida.
- Acceso prioritario a soporte médico.

### ✔ Perfil del Usuario
- Información personal.
- Configuración básica.

### ✔ Login
- Acceso a la plataforma para usuarios registrados.

---

## 🧩 Componentes Reutilizables

La aplicación integra múltiples componentes propios:

- **Badge** – Etiquetas de estado.
- **Card** – Contenedores visuales reutilizables.
- **Modal** – Ventanas emergentes configurables.
- **ProgressBar** – Barra de progreso para tratamientos.
- **TabNavigator** – Navegación principal.
- **Toast** – Notificaciones flotantes.

---

## 📁 Estructura del Proyecto

telemed-pro/
│── index.html
│── README.md
│
├── assets/
│ ├── css/
│ │ └── styles.css
│ │
│ ├── js/
│ ├── app.js
│ │
│ ├── components/
│ │ ├── Badge.js
│ │ ├── Card.js
│ │ ├── Modal.js
│ │ ├── ProgressBar.js
│ │ ├── TabNavigator.js
│ │ └── Toast.js
│ │
│ ├── screens/
│ │ ├── HomeScreen.js
│ │ ├── EmergencyScreen.js
│ │ ├── ChatScreen.js
│ │ ├── AppointmentsScreen.js
│ │ ├── PrescriptionsScreen.js
│ │ ├── ProfileScreen.js
│ │ └── LoginScreen.js
│ │
│ └── utils/
│ └── api.js
│
└── assets/
└── images/

yaml
Copiar código

---

## ⚙️ Instalación y Ejecución

No requiere instalación de dependencias ni frameworks.

### ▶ Ejecutar la aplicación
Solo abre el archivo:

index.html

bash
Copiar código

o utiliza un servidor local:

npx http-server .

yaml
Copiar código

---

## 🛠 Tecnologías Utilizadas

- **HTML5**
- **CSS3**
- **JavaScript Vanilla**
- **Componentes modulares**
- **Diseño responsivo**
- **FormSubmit (para envío de formularios)**

---

## 🧪 Problemas y Soluciones

### 🔹 Navegación entre pantallas
El reto era manejar las secciones sin recargar la página.  
**Solución:** sistema de navegación propio usando `TabNavigator` y eventos.

### 🔹 Modales reutilizables
Crear un modal diferente por pantalla generaba código duplicado.  
**Solución:** componente `Modal.js` totalmente configurable.

### 🔹 Notificaciones globales
Se necesitaba un sistema centralizado.  
**Solución:** implementación de `Toast.js` como gestor universal.

---

## 📈 Mejoras Futuras

- Integración con APIs reales.
- Sistema de autenticación completo.
- Historial médico por usuario.
- Videollamadas en tiempo real.
- Carga de archivos y exámenes.

---

## 👨‍💻 Autor

Proyecto desarrollado para fines académicos en la asignatura de aplicaciones móviles / desarrollo web.

---