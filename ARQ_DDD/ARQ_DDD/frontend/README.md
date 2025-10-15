# 🌐 ARQ_DDD – Arquitectura con Domain-Driven Design (DDD)

Este proyecto implementa una **arquitectura basada en DDD (Domain-Driven Design)** aplicada a un sistema empresarial compuesto por tres contextos principales:

- 📦 **Pedidos (Orders)**
- 🏷️ **Inventario (Inventory)**
- 🚚 **Envíos (Shipping)**

Cada contexto representa un **subdominio independiente**, con sus propias entidades, casos de uso y repositorios, pero **se comunican entre sí mediante servicios o eventos de aplicación**.

---

## 🧠 Arquitectura del Proyecto

backend/
└── src/
├── contexts/
│ ├── orders/ ← Contexto Pedidos
│ ├── inventory/ ← Contexto Inventario
│ └── shipping/ ← Contexto Envíos
├── shared/ ← Objetos de valor y tipos comunes
└── index.ts ← Punto de entrada del backend

frontend/
└── src/
├── ui/
│ ├── OrdersView.tsx
│ ├── InventoryView.tsx
│ ├── ShippingView.tsx
│ ├── App.css
│ └── entities/
│ ├── Order.ts
│ ├── Product.ts
│ └── Shipment.ts
├── App.tsx
├── main.tsx
└── index.css

yaml
Copiar código

---

## ⚙️ Tecnologías Utilizadas

### 🖥️ **Frontend**
- ⚛️ React + TypeScript
- 🎨 CSS Moderno (con diseño responsive y animaciones suaves)
- 🧩 Componentes organizados por contexto (UI limpia con tabs)

### 💻 **Backend**
- Node.js + TypeScript
- Patrón DDD con separación clara de dominios
- Repositorios en memoria (pueden reemplazarse por DB real)
- Entidades, Casos de Uso y Value Objects

---

## 🧩 Contextos de Dominio

### 📦 **Pedidos (Orders)**
- Entidad principal: `Order`
- Estados: `CREATED`, `APPROVED`, `SHIPPED`, `CANCELLED`
- Casos de uso: Crear, Aprobar, Cancelar pedido
- Repositorio: `InMemoryOrderRepository`

### 🏷️ **Inventario (Inventory)**
- Entidad principal: `Product`
- Funcionalidad: Aumentar / disminuir stock
- Valida disponibilidad antes de despachar un pedido

### 🚚 **Envíos (Shipping)**
- Entidad principal: `Shipment`
- Estados: `PENDING`, `IN_TRANSIT`, `DELIVERED`
- Casos de uso: iniciar envío y marcar como entregado

---

## 💡 Diseño DDD Aplicado

El sistema se estructura en **capas y contextos delimitados**, siguiendo los principios de DDD:

- **Domain:** Entidades, objetos de valor y lógica de negocio pura  
- **Application:** Casos de uso que orquestan las operaciones del dominio  
- **Infrastructure:** Repositorios o adaptadores concretos  
- **Shared:** Tipos y Value Objects reutilizables entre contextos  

Cada contexto evoluciona de forma **autónoma**, promoviendo **bajo acoplamiento y alta cohesión**.

---

## 🚀 Ejecución del Proyecto

### 🖥️ 1. Clonar el repositorio
```bash
git clone https://github.com/tuusuario/ARQ_DDD.git
cd ARQ_DDD
🧱 2. Instalar dependencias
bash
Copiar código
npm install
💡 3. Ejecutar el Frontend
bash
Copiar código
cd frontend
npm run dev
Abre tu navegador en 👉 http://localhost:5173

⚙️ 4. Ejecutar el Backend (si aplica)
bash
Copiar código
cd backend
npm run dev
🧭 Interfaz de Usuario
El frontend presenta una interfaz con pestañas interactivas:

Contexto	Icono	Descripción
📦 Pedidos	🛒	Crear, listar y gestionar pedidos
🏷️ Inventario	📦	Ver stock y modificar productos
🚚 Envíos	📬	Controlar estado de los envíos

🎨 Estilo visual
Fondo con degradado azul claro

Tarjetas con sombras suaves y emojis

Botones redondeados con animaciones

Diseño responsive para pantallas pequeñas

📁 Estructura de Estilos
Los estilos se dividen en dos niveles:

index.css: Estilos globales y base de tipografía / colores

ui/App.css: Estilos específicos para la interfaz de gestión DDD (tabs, formularios, tarjetas)

🧪 Extensiones futuras
✅ Conexión real a base de datos
✅ Comunicación entre contextos por eventos
✅ API REST o GraphQL
✅ Autenticación y autorización (JWT u OAuth2)
✅ Pruebas unitarias y de integración