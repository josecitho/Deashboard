# 📋 Estándares de Código

## Convenciones de Nombrado

### Variables y Funciones
```javascript
// ✅ Correcto - camelCase
const userName = 'Juan';
const getUserData = () => {};
const isLoading = true;

// ❌ Incorrecto
const user_name = 'Juan';
const GetUserData = () => {};
const loading = true;
```

### Componentes React
```javascript
// ✅ Correcto - PascalCase
function UserCard() {}
const DataChart = () => {};

// ❌ Incorrecto
function userCard() {}
const data_chart = () => {};
```

### Constantes
```javascript
// ✅ Correcto - UPPER_SNAKE_CASE
const MAX_RETRIES = 3;
const API_TIMEOUT = 5000;

// ❌ Incorrecto
const maxRetries = 3;
const api_timeout = 5000;
```

### CSS Classes
```css
/* ✅ Correcto - kebab-case */
.chart-panel { }
.card-title { }

/* ❌ Incorrecto */
.chartPanel { }
.card_title { }
```

## 📏 Líneas de Código

- Máximo 100 caracteres por línea
- Máximo 300 líneas por archivo
- Máximo 5 niveles de indentación

## 🗂️ Estructura de Carpetas

```
src/
├── components/       # Componentes React reutilizables
├── pages/           # Componentes de página
├── hooks/           # Custom hooks
├── services/        # Servicios API
├── utils/           # Funciones utilitarias
├── styles/          # Estilos globales
└── App.js           # Componente raíz
```

## 💬 Comentarios

```javascript
// ✅ Correcto - Comentarios significativos
// Carga los datos del usuario basado en su ID
const loadUser = (id) => {};

// ❌ Incorrecto - Obvio/sin utilidad
// Establece el usuario
const loadUser = (id) => {};

// JSDoc para funciones públicas
/**
 * Calcula el promedio de valores
 * @param {number[]} values - Array de números
 * @returns {number} El promedio
 */
const calculateAverage = (values) => {};
```

## 🎯 Importes

```javascript
// ✅ Correcto - Ordenados
import React from 'react';
import PropTypes from 'prop-types';
import './Component.css';

// ❌ Incorrecto - Desordenados
import './Component.css';
import React from 'react';
import PropTypes from 'prop-types';
```

## 🧹 Calidad de Código

### Antes de Commit
```bash
# Formatea código
npm run format

# Verifica linting
npm run lint

# Ejecuta tests
npm test

# Compila
npm run build
```

## ❌ Lo Que Evitar

- ❌ Variables globales
- ❌ Funciones demasiado largas
- ❌ Código duplicado
- ❌ Console.log en producción
- ❌ Magic numbers sin explicación
- ❌ Dependencias innecesarias
- ❌ Comentarios obsoletos

## ✅ Lo Que Buscar

- ✅ Código limpio y legible
- ✅ Funciones pequeñas y enfocadas
- ✅ DRY (Don't Repeat Yourself)
- ✅ SOLID principles
- ✅ Documentación clara
- ✅ Sin warnings
- ✅ Tests unitarios

---

Siguiendo estos estándares mantenemos el código profesional y mantenible.
