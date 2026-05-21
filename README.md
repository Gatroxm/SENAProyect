# GatroxM.dev - Tienda Tecnológica

Proyecto de tienda en línea moderna construida con **HTML, CSS y JavaScript vanilla** (sin frameworks ni librerías externas).

---

## 📁 Estructura del Proyecto

```
Proyecto Sena/
├── index.html              # Página principal
├── products.html           # Página de productos
├── products-detail.html           # Página de detalle de productos
├── cart.html              # Página del carrito
├── contact.html           # Página de contacto
├── history-cart.html       # Historial de compras
├── login.html              # Acceso de usuario
├── register.html           # Registro de usuario
├── dashboard.html          # Panel administrativo
├── profile.html            # Perfil de usuario
├── products.json          # Base de datos de productos
├── README.md              # Este archivo
├── css/
│   └── styles.css         # Estilos globales y por página
├── styles-panel.css       # Estilos del dashboard administrativo
└── js/
    └── app.js             # Lógica del carrito (JavaScript vanilla)
```

---

## 🚀 Cómo Ejecutar el Proyecto

### Opción 1: Live Server (Recomendado en VS Code)

1. Instala la extensión **Live Server** en VS Code
2. Haz clic derecho en `index.html`
3. Selecciona **"Open with Live Server"**
4. El navegador se abrirá automáticamente en `http://localhost:5500`

### Opción 2: Python (Servidor HTTP)

Abre una terminal en la carpeta del proyecto y ejecuta:

```bash
python -m http.server 8000
```

Luego abre `http://localhost:8000` en tu navegador.

### Opción 3: Node.js (si tienes npm)

```bash
npx http-server
```

Abre la URL que te muestre en la terminal.

### Opción 4: Abrir directamente (Limitado)

Simplemente haz doble clic en `index.html`, pero ten en cuenta que `fetch()` de `products.json` no funcionará por restricciones CORS. Para la documentación se puede usar cualquier opción.

### Vistas especiales

- `index2.html` funciona como una landing alternativa con diseño visual más grande.
- `dashboard.html` usa `styles-panel.css` y muestra el panel administrativo.
- `login.html` y `register.html` usan estilos externos desde `css/styles.css`.
- `history-cart.html` es una vista de historial de compras con su propio bloque de estilos centralizado.

---

## 🛒 Cómo Funciona el Carrito

### Flujo de Usuario

1. **Navega a Index o Products**: Ve a `index.html` o `products.html`
2. **Agrega Productos**: Haz clic en "Agregar al carrito"
   - El botón mostrará "Agregado" temporalmente
   - El carrito se guarda automáticamente en `localStorage`
3. **Ve al Carrito**: Navega a `cart.html`
4. **Ajusta Cantidades**: Usa los botones `+` y `-` para modificar
5. **Revisa Resumen**: El total se calcula automáticamente con envío y descuento

### Almacenamiento

- El carrito se guarda en **`localStorage`** con la clave `cart`
- Se persiste incluso si cierras el navegador
- Formato: `{ "1": 2, "2": 1 }` (productId: cantidad)

### Simulación Automática

En `contact.html`, al cargar la página se agregan automáticamente:
- 1 unidad del Producto 1 (Laptop Gamer ASUS)
- 1 unidad del Producto 2 (Teclado Mecánico RGB)

Para probar, ve a `contact.html` y luego a `cart.html` para ver los productos precargados.

---

## 📋 Productos Disponibles

Los productos están definidos en `products.json`:

| ID | Nombre | Precio | Descripción |
|---|---|---|---|
| 1 | Laptop Gamer ASUS | $5.499.900 | Ryzen 9 · RTX 4070 · 32GB RAM |
| 2 | Teclado Mecánico RGB | $420.000 | Switch Blue · RGB Premium |
| 3 | Mouse Gamer Pro | $189.900 | Wireless · Ultra Precision |

---

## 💰 Cálculo de Totales

- **Subtotal**: Suma de todos los productos × cantidad
- **Envío**: $20.000 (gratis si carrito vacío)
- **Descuento**: -$50.000 (si subtotal ≥ $5.000.000)
- **Total**: Subtotal + Envío - Descuento

---

## 🔧 API JavaScript (Funciones Públicas)

### `addToCart(productId, quantity = 1)`
Agrega productos al carrito.

```javascript
addToCart(1);      // Agrega 1 unidad del producto 1
addToCart(2, 3);   // Agrega 3 unidades del producto 2
```

### `seedCart([productIds])`
Simula productos agregados (para testing).

```javascript
seedCart([1, 2]);   // Agrega 1 unidad de cada producto
```

### `window.CART`
Objeto global que almacena el estado del carrito.

```javascript
console.log(window.CART);  // { "1": 2, "2": 1 }
```

---

## 🎨 Estilos y Diseño

### Estructura CSS

- **`styles.css`**: 
  - Estilos globales (reset, body, header, footer)
  - Estilos específicos por página usando scopes (`.products-page`, `.contact-page`, `.cart-page`)
  - Media queries para responsive (768px, 900px)
- **`styles-panel.css`**:
  - Estilos del panel administrativo (`dashboard.html`)
  - Layout de sidebar, tarjetas, tabla y panel lateral

### Paleta de Colores

- **Fondo**: `#050816` (casi negro)
- **Header/Fondos**: `#0f172a` (azul muy oscuro)
- **Texto**: `#fff` (blanco)
- **Acentos**: `#8b5cf6` (púrpura)
- **Secundario**: `#94a3b8` (gris claro)

### Tipografía

- **Font**: Poppins (importada desde Google Fonts)
- **Fallback**: Arial

---

## 📱 Responsive Design

El proyecto es totalmente responsivo:

- **Desktop**: 1024px+
- **Tablet**: 768px - 900px
- **Mobile**: < 768px

Todos los elementos se adaptan automáticamente.

---

## 🔍 Requisitos Técnicos

- **Navegador moderno** (Chrome, Firefox, Edge, Safari)
- Soporte para `fetch()` API (ES6+)
- `localStorage` habilitado
- **Sin dependencias externas** (JavaScript vanilla puro)

---

## 🐛 Solución de Problemas

### El carrito no carga productos
- **Problema**: `products.json` no se carga
- **Solución**: Asegúrate de servir los archivos por HTTP (no abrir directamente)

### Los estilos no se ven correctamente
- **Problema**: CSS no se carga
- **Solución**: Verifica que la ruta `./css/styles.css` sea correcta desde cada página

### `seedCart` no funciona
- **Problema**: No está siendo llamado
- **Solución**: Accede a `contact.html` para que se ejecute automáticamente

---

## 📚 Páginas del Proyecto

### `index.html` - Inicio
- Presentación del sitio
- Hero con CTA
- Grid de 3 productos destacados
- Links a todas las páginas

### `products.html` - Productos
- Grid completo de productos (3 items)
- Tarjetas con imagen, descripción y precio
- Botones para agregar al carrito
- Diseño más elegante con Poppins font

### `cart.html` - Carrito de Compras
- Renderiza dinámicamente todos los productos en el carrito
- Controles para ajustar cantidades
- Resumen desglosado (subtotal, envío, descuento, total)
- Botón "Finalizar compra"

### `contact.html` - Contacto
- Formulario de contacto (sin funcionalidad de envío)
- Información de contacto
- **Simula automáticamente 2 productos en el carrito**

### `history-cart.html` - Historial de compras
- Vista tipo panel con estadísticas y tabla de pedidos
- Barra lateral de navegación
- Panel de tecnologías y actividad reciente

### `login.html` - Inicio de sesión
- Formulario para acceso de usuario
- Fondo con efectos visuales
- Acceso a recuperación de contraseña y redes sociales

### `register.html` - Registro
- Formulario de creación de cuenta
- Campos de datos personales y contraseña
- Opciones sociales para registro rápido

### `dashboard.html` - Panel administrativo
- Sidebar lateral con navegación
- Tarjetas de métricas
- Tabla de proyectos, panel de tecnologías y actividad reciente

### `profile.html` - Perfil de usuario
- Página reservada para información personal del usuario
- Excluida de los estilos del navbar común

---

## 🚢 Deployment

Para subir el proyecto a producción:

1. Asegúrate de que todos los archivos estén en la raíz del servidor
2. El servidor debe servir JSON correctamente
3. Los navegadores deben tener habilitado `localStorage`
4. Considera agregar un backend real si necesitas persistencia de datos

---

## 📝 Notas de Desarrollo

- El código en `js/app.js` expone `window.addToCart` y `window.seedCart` para debugging
- El carrito se guarda automáticamente cada vez que cambia
- Usa `console.log(window.CART)` para ver el estado del carrito
- Todos los precios se formatean con miles (`.`) automáticamente
- `css/styles.css` concentra las páginas públicas y `styles-panel.css` concentra el dashboard

---

## ✅ Checklist de Prueba

- [ ] Navega a `index.html` sin errores
- [ ] Haz clic en "Agregar al carrito" en 3 productos diferentes
- [ ] Ve a `cart.html` y verifica que los 3 productos aparezcan
- [ ] Ajusta cantidades con + y -
- [ ] Verifica que el total se recalcule
- [ ] Recarga la página (el carrito debe persistir)
- [ ] Ve a `contact.html` (debe agregar automáticamente 2 productos)
- [ ] Regresa a `cart.html` (debe mostrar 5 productos en total)
- [ ] Abre DevTools (F12) → Application → LocalStorage y verifica la clave `cart`
- [ ] Abre `login.html` y `register.html` para validar los estilos externos
- [ ] Abre `dashboard.html` para validar el panel administrativo
- [ ] Abre `history-cart.html` para validar el historial de compras

---

## 📄 Licencia

Proyecto educativo - Sena

---

**¡Listo para usar!** 🎉
