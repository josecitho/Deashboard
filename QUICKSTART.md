# 🚀 Inicio Rápido

Guía rápida para empezar a usar tu Dashboard Pro.

## ⚡ En 5 Pasos

### 1. Instalar Dependencias
```bash
npm install
```

### 2. Iniciar Desarrollo
```bash
npm start
```

La aplicación se abre en [http://localhost:3000](http://localhost:3000)

### 3. Actualizar Datos (Opcional)
Edita `public/data.json` con tus datos:
```json
[
  { "date": "2025-01-15", "category": "A", "value": 450 },
  { "date": "2025-01-16", "category": "B", "value": 520 }
]
```

### 4. Personalizar Colores (Opcional)
En `src/App.css`, busca `:root` y cambia los colores:
```css
:root {
  --accent: #tu-color-aqui;
}
```

### 5. Compilar para Producción
```bash
npm run build
```

---

## 📁 Estructura Importante

```
src/
├── App.js          ← Componente principal
├── App.css         ← Estilos del dashboard
└── index.css       ← Estilos globales
public/
└── data.json       ← Tus datos aquí
package.json        ← Dependencias
```

---

## 🎨 Colores Principales

Edita en `src/App.css`:

```css
--primary: #0f172a    /* Fondo oscuro */
--accent: #3b82f6     /* Azul (cambiar aquí) */
--success: #10b981    /* Verde */
--danger: #ef4444     /* Rojo */
```

---

## 📊 Formato de Datos

Tu `data.json` debe tener esta estructura:

```json
[
  {
    "date": "2025-01-15",
    "category": "Categoría",
    "value": 450
  }
]
```

**Campos:**
- `date` (obligatorio): Fecha YYYY-MM-DD
- `value` (obligatorio): Número
- `category` (opcional): Texto

---

## 🖼️ Cambiar Tipo de Gráfico

En `src/App.js`, línea ~85:

```javascript
// Cambiar de:
type: 'line'

// A uno de estos:
type: 'bar'        // Gráfico de barras
type: 'pie'        // Gráfico de pastel
type: 'doughnut'   // Gráfico de dona
type: 'radar'      // Gráfico de radar
type: 'area'       // Gráfico de área
```

---

## 🎯 Cambiar Título y Descripción

En `src/App.js`, línea ~165-166:

```jsx
// Cambiar esto:
<h1>📊 Dashboard Pro</h1>
<p className="subtitle">Tu descripción aquí</p>

// A lo que quieras:
<h1>📈 Mi Dashboard Personalizado</h1>
<p className="subtitle">Análisis de mis datos</p>
```

---

## 📝 Editar Estadísticas

En `src/App.js`, línea ~148-152:

```javascript
const stats = {
  total: data.length,
  average: ...,
  maximum: ...,
  minimum: ...
};
```

Puedes agregar más estadísticas aquí y mostrarlas en las cards.

---

## 🔍 Estructura de Cards

En `src/App.js`, línea ~181-198:

```jsx
<div className="card">
  <div className="card-title">📊 Título</div>
  <div className="card-value">{stats.valor}</div>
</div>
```

Añade más `<div className="card">` para más tarjetas.

---

## 🌐 Desplegar en Vercel

```bash
# 1. Instala vercel
npm i -g vercel

# 2. Despliega
vercel
```

---

## 📚 Documentación Completa

- 📖 `README.md` - Guía completa
- 🎨 `IMPROVEMENTS.md` - Qué cambió
- 🤝 `CONTRIBUTING.md` - Cómo contribuir
- 📋 `STANDARDS.md` - Estándares de código

---

## ⚙️ Configuración Avanzada

### Variables de Entorno

Copia `.env.example` a `.env.local`:
```bash
cp .env.example .env.local
```

Luego edita tus variables:
```
REACT_APP_API_URL=tu-url-aqui
```

Úsalas en tu código:
```javascript
const apiUrl = process.env.REACT_APP_API_URL;
```

---

## 🐛 Troubleshooting

### Puerto 3000 ocupado
```bash
# Usa otro puerto
PORT=3001 npm start
```

### node_modules dañados
```bash
rm -rf node_modules package-lock.json
npm install
```

### Cambios no aparecen
```bash
# Limpia cache del navegador
Ctrl+F5 (Windows)
Cmd+Shift+R (Mac)
```

---

## ✨ Próximas Mejoras Sugeridas

- [ ] Agregar filtros de fecha
- [ ] Exportar datos a CSV/PDF
- [ ] Tema oscuro
- [ ] Múltiples gráficos
- [ ] Backend API
- [ ] Autenticación
- [ ] Notificaciones

---

## 💬 ¿Necesitas Ayuda?

1. Revisa `README.md`
2. Consulta `IMPROVEMENTS.md`
3. Lee los comentarios en el código
4. Experimenta cambiando valores

---

**¡Listo! Tu dashboard está completamente configurado.** 🎉

Ahora puedes:
- ✅ Ejecutar `npm start`
- ✅ Ver los cambios en tiempo real
- ✅ Personalizar según necesites
- ✅ Desplegar a producción

**¡Que disfrutes tu dashboard profesional!** 🚀
