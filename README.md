# Pedidos Express - E-commerce Application

Una aplicación web completa de comercio electrónico para productos del hogar con entrega rápida en Satélite Norte, Santa Cruz, Bolivia.

## 🚀 Características

### ✅ Autenticación Completa
- Sistema de login/registro con validación
- Cuenta demo disponible (demo@pedidosexpress.com / Demo@123)
- Gestión de sesiones con localStorage
- Validación de contraseñas con requisitos de seguridad

### 🛒 Sistema de Compras
- **60 productos reales** organizados en 4 categorías con colores específicos:
  - 🔵 Electrodomésticos (15 productos) - Azul
  - 🟣 Ropa país (15 productos) - Rosa
  - 🟢 Víveres (15 productos) - Verde
  - 🟡 Productos de Limpieza (15 productos) - Amarillo
- Carrito de compras con localStorage
- Búsqueda de productos en tiempo real
- Sistema de favoritos
- Filtrado por categorías
- Imágenes reales de productos de alta calidad
- Detalles mejorados con características y estado de stock

### 💳 Checkout y Pagos
- **4 métodos de pago reales**:
  - 💚 WhatsApp (coordinación directa) - Logo real
  - 🟠 Tigo Money (transferencia) - Logo oficial
  - ⚫ Código QR (generado automáticamente)
  - 💵 Efectivo (contra entrega)
- **Comprobante automático** con cada pedido
- **Factura fiscal** opcional con NIT
- Validación completa de campos obligatorios

### 🔥 Ofertas Especiales
- Ofertas destacadas por categoría con colores específicos
- Interfaz mejorada con badges y descuentos visuales
- Imágenes reales para cada oferta
- Descuentos automáticos en productos seleccionados
- Newsletter con suscripciones
- Promociones por tiempo limitado

### 📱 Diseño Responsivo
- Optimizado para móviles, tablets y desktop
- Interfaz moderna con gradientes y animaciones
- Navegación intuitiva con menú hamburguesa
- Modales y notificaciones con Sweet Alert

### 📞 Contacto y Redes Sociales
- Información completa de contacto
- Enlaces a redes sociales (Facebook, Instagram, TikTok, WhatsApp)
- Formulario de contacto integrado
- Horarios de atención y ubicación

## 🛠️ Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Estilos modernos con Flexbox/Grid
- **JavaScript ES6+** - Funcionalidad interactiva
- **SweetAlert2** - Notificaciones elegantes
- **QRCode.js** - Generación de códigos QR
- **Font Awesome** - Iconografía
- **Google Fonts** - Tipografía (Inter)

## 📁 Estructura del Proyecto

```
pedidos-express/
├── html/
│   ├── auth.html          # Página de autenticación
│   └── index.html         # Página principal
├── css/
│   ├── auth.css           # Estilos de autenticación
│   └── styles.css         # Estilos principales
├── javascript/
│   ├── auth.js            # Sistema de autenticación
│   ├── products.js        # Base de datos de productos
│   └── app.js             # Funcionalidad principal
└── README.md              # Documentación
```

## 🚀 Cómo Usar

### 1. Acceso a la Aplicación
- Abre `html/auth.html` en tu navegador
- Usa la cuenta demo: `demo@pedidosexpress.com` / `Demo@123`
- O regístrate con una nueva cuenta

### 2. Navegación
- **Inicio**: Hero section con información general
- **Categorías**: 4 categorías principales de productos
- **Productos**: Catálogo completo con filtros y búsqueda
- **Ofertas**: Promociones especiales
- **Contacto**: Información y formulario de contacto

### 3. Compras
1. Explora productos por categoría o usa la búsqueda
2. Haz clic en "Agregar al Carrito"
3. Ve al carrito (icono en navbar)
4. Procede al checkout
5. Completa la información del cliente
6. Selecciona método de pago
7. Confirma el pedido
8. Recibe tu comprobante

### 4. Funcionalidades Especiales
- **Búsqueda**: Escribe en el campo de búsqueda (mínimo 3 caracteres)
- **Favoritos**: Haz clic en el corazón para marcar productos favoritos
- **Ofertas**: Explora las ofertas especiales por categoría
- **Newsletter**: Suscríbete para recibir ofertas por email
- **WhatsApp**: Contacta directamente por WhatsApp

## 🎨 Características de Diseño

### Paleta de Colores
- **Primario**: Gradiente azul-púrpura (#667eea → #764ba2)
- **Secundario**: Gradiente rojo-naranja (#ff6b6b → #ffa726)
- **Éxito**: Verde (#28a745)
- **Texto**: Gris oscuro (#2c3e50)

### Elementos Visuales
- Gradientes modernos
- Sombras suaves
- Bordes redondeados
- Animaciones CSS
- Iconografía Font Awesome
- Imágenes reales de Unsplash

## 📊 Base de Datos de Productos

### Electrodomésticos (15 productos)
- Refrigeradores, lavadoras, microondas
- Televisores, licuadoras, hornos
- Aspiradoras, planchas, ventiladores
- Cafeteras, secadoras, arroceras

### Ropa (15 productos)
- Polos, jeans, vestidos, camisas
- Sudaderas, pantalones deportivos
- Blusas, shorts, chaquetas
- Faldas, camisetas, leggings

### Víveres (15 productos)
- Arroz, aceite, azúcar, harina
- Fideos, leche, huevos, pan
- Avena, atún, sardinas, frijoles
- Lentejas, café, té

### Limpieza (15 productos)
- Detergentes, jabones, limpiadores
- Desinfectantes, esponjas, papel higiénico
- Toallas de papel, limpiadores de vidrios
- Aromatizantes, cloro, cepillos

## 🔧 Funcionalidades Técnicas

### Almacenamiento Local
- **currentUser**: Usuario actual logueado
- **cart**: Carrito de compras
- **favorites**: Productos favoritos
- **registeredUsers**: Usuarios registrados
- **orders**: Historial de pedidos
- **newsletterSubscriptions**: Suscripciones al newsletter
- **contactMessages**: Mensajes de contacto

### Validaciones
- Email válido
- Contraseñas seguras (8+ caracteres, mayúscula, minúscula, número, símbolo)
- Campos obligatorios en checkout
- NIT para facturación fiscal

### Métodos de Pago
1. **WhatsApp**: Coordinación directa
2. **Tigo Money**: Datos de transferencia
3. **Código QR**: Generado automáticamente
4. **Efectivo**: Pago contra entrega

## 🌟 Características Destacadas

- ✅ **60 productos reales** con imágenes de alta calidad
- ✅ **Sistema de autenticación completo** con validaciones
- ✅ **4 métodos de pago reales** con logos oficiales
- ✅ **Comprobante y factura** automáticos
- ✅ **Sweet Alert** para todas las notificaciones
- ✅ **Diseño responsive** para todos los dispositivos
- ✅ **Búsqueda en tiempo real** de productos
- ✅ **Sistema de favoritos** persistente
- ✅ **Ofertas especiales mejoradas** con colores específicos por categoría
- ✅ **Integración con redes sociales**
- ✅ **Newsletter** con suscripciones
- ✅ **Formulario de contacto** funcional
- ✅ **QR codes** generados dinámicamente
- ✅ **Categorías con colores específicos** y animaciones
- ✅ **Interfaz de ofertas mejorada** con badges y diseño moderno
- ✅ **Detalles de productos mejorados** con características y estado de stock

## 📱 Compatibilidad

- ✅ Chrome, Firefox, Safari, Edge
- ✅ Móviles (iOS/Android)
- ✅ Tablets
- ✅ Desktop
- ✅ Modo offline (funcionalidad básica)

## 🚀 Mejoras Implementadas

### 🎨 Diseño Visual Mejorado
- **Categorías con Imágenes de Fondo**: Cada categoría ahora tiene imágenes de fondo reales con overlay
- **Efectos Visuales Avanzados**: Animaciones de hover, transiciones suaves y efectos de profundidad
- **Tarjetas Premium**: Sombras mejoradas, gradientes y efectos de blur
- **Iconos con Efectos**: Iconos con backdrop-filter y efectos de brillo

### 🛍️ Ofertas Especiales Mejoradas
- **Overlay Interactivo**: Efectos de hover con iconos animados
- **Badges Mejorados**: Diseño más atractivo con colores específicos por categoría
- **Imágenes Optimizadas**: Imágenes de alta calidad con mejor resolución
- **Botones CTA Mejorados**: Diseño más llamativo con iconos

### 🎯 Productos Optimizados
- **Imágenes de Alta Calidad**: Todas las imágenes optimizadas con parámetros de calidad
- **Marca TAUR Destacada**: Badge de marca más visible y atractivo
- **Efectos de Hover**: Animaciones suaves al pasar el mouse
- **Gradientes por Categoría**: Colores específicos para cada tipo de producto

### 💳 Métodos de Pago Reales
- **Logos Corporativos**: Imágenes reales de WhatsApp y Tigo Money
- **Colores de Marca**: Colores corporativos específicos para cada método
- **Diseño Profesional**: Interfaz más realista y profesional

## 🎯 Objetivo del Proyecto

Crear una experiencia de compra completa y moderna para productos del hogar, con enfoque en la rapidez de entrega y la facilidad de uso, específicamente diseñada para la comunidad de Satélite Norte en Santa Cruz, Bolivia.

---

**Desarrollado con ❤️ para Pedidos Express**
