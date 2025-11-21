# 📊 Dashboard Pro

Dashboard profesional y moderno para análisis de datos en tiempo real, construido con React y Chart.js.

## ✨ Características

- ✅ **Interfaz moderna y responsiva** - Diseño elegante que se adapta a cualquier dispositivo
- 📊 **Gráficos interactivos** - Visualización de datos con Chart.js
- 📈 **Estadísticas en tiempo real** - Total, promedio, máximo y mínimo
- 📋 **Tabla de datos** - Visualización detallada de registros
- 🎨 **Diseño profesional** - Paleta de colores moderna y consistente
- ⚡ **Rendimiento optimizado** - Aplicación rápida y fluida
- 🌐 **Completamente responsivo** - Funciona perfectamente en móviles y tablets

## 🚀 Inicio Rápido

### Requisitos previos
- Node.js v14 o superior
- npm o yarn

### Instalación

1. **Clonar o descargar el proyecto**
```bash
cd mi-app
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Iniciar el servidor de desarrollo**
```bash
npm start
```

La aplicación se abrirá en [http://localhost:3000](http://localhost:3000)

## 📁 Estructura del Proyecto

```
mi-app/
├── public/
│   ├── index.html          # HTML principal
│   ├── data.json           # Datos de ejemplo
│   └── manifest.json       # Configuración PWA
├── src/
│   ├── App.js              # Componente principal
│   ├── App.css             # Estilos del dashboard
│   ├── index.js            # Punto de entrada
│   └── index.css           # Estilos globales
├── package.json            # Dependencias del proyecto
└── README.md               # Este archivo
```

## 🔧 Scripts Disponibles

### `npm start`
Inicia la aplicación en modo desarrollo.
- Abre [http://localhost:3000](http://localhost:3000) en el navegador
- Se recarga automáticamente al hacer cambios

### `npm test`
Ejecuta los tests en modo observación.

### `npm run build`
Compila la aplicación para producción en la carpeta `build/`.
- Minifica y optimiza el código
- Listo para deploying

### `npm run eject`
⚠️ **Operación irreversible**. Expone toda la configuración de webpack y dependencias.

## 📊 Formato de Datos

El archivo `public/data.json` debe contener un array de objetos con la siguiente estructura:

```json
[
  {
    "date": "2025-01-15",
    "category": "Categoría A",
    "value": 450
  },
  {
    "date": "2025-01-16",
    "category": "Categoría B",
    "value": 520
  }
]
```

**Campos requeridos:**
- `date` (string): Fecha en formato YYYY-MM-DD
- `value` (number): Valor numérico
- `category` (string, opcional): Categoría del dato

## 🎨 Personalización

### Cambiar colores
Edita las variables CSS en `src/App.css` dentro de `:root`:

```css
:root {
  --primary: #0f172a;
  --accent: #3b82f6;
  --success: #10b981;
  /* ... más variables */
}
```

### Cambiar título y descripción
En `src/App.js`, busca la sección del header y modifica:
```jsx
<h1>📊 Tu Título</h1>
<p className="subtitle">Tu descripción</p>
```

### Cambiar tipo de gráfico
En `src/App.js`, busca `type: 'line'` en la configuración de Chart.js y cámbialo a:
- `'bar'` - Gráfico de barras
- `'pie'` - Gráfico de pastel
- `'doughnut'` - Gráfico de dona
- `'radar'` - Gráfico de radar

## 🌐 Despliegue

### Vercel (Recomendado)
```bash
npm install -g vercel
vercel
```

### Netlify
1. Ejecutar `npm run build`
2. Arrastra la carpeta `build/` a [Netlify](https://netlify.com)

### GitHub Pages
```bash
npm run build
# Configura la carpeta build como rama gh-pages
```

## 📦 Dependencias

- **React 19.2** - Librería UI
- **Chart.js 4.4** - Visualización de datos
- **React Scripts 5.0** - Tooling y bundling

## 🛠️ Herramientas de Desarrollo

- ESLint - Linting de código
- React Testing Library - Testing
- Webpack - Bundling

## 📝 Licencia

Este proyecto está bajo la licencia MIT. Siéntete libre de usarlo en tus proyectos.

## 👨‍💻 Autor

Creado con ❤️ para profesionales que buscan dashboards modernos y eficientes.

## 💬 Soporte

Si encuentras algún problema o tienes sugerencias:
1. Revisa los [issues existentes](https://github.com)
2. Crea un nuevo issue describiendo el problema
3. Incluye pasos para reproducir el error

## 🚀 Mejoras Futuras

- [ ] Filtros de datos interactivos
- [ ] Exportación a PDF/Excel
- [ ] Temas oscuro/claro
- [ ] Múltiples gráficos
- [ ] Autenticación de usuarios
- [ ] API backend conectada

---

**Hecho con React ⚛️ y Chart.js 📊**
