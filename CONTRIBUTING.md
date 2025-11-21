# Guía de Contribución

## 🤝 Contribuyendo al Proyecto

¡Gracias por tu interés en contribuir a Dashboard Pro! Aquí están las pautas para mantener la calidad del código.

## 📝 Antes de Empezar

1. Haz fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 🎨 Estilos de Código

### JavaScript/React
```javascript
// ✅ Bien
const handleDataLoad = async () => {
  try {
    const response = await fetch('/data.json');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error:', error);
  }
};

// ❌ Evitar
function handle(){
fetch('/data.json').then(r=>r.json()).then(d=>console.log(d))
}
```

### CSS
- Usa variables CSS para colores
- Mantén las clases cortas y descriptivas
- Agrupa media queries al final
- Usa unidades rem para escalabilidad

### Commits
- Mensajes claros y descriptivos
- Prefijos: `feat:`, `fix:`, `docs:`, `style:`, `refactor:`
- Ejemplo: `feat: add dark mode toggle`

## 🧪 Testing

Todos los componentes nuevos deben incluir tests:
```bash
npm test
```

## 📚 Documentación

- Actualiza README.md si cambias funcionalidades
- Agrega comentarios JSDoc a funciones complejas
- Mantén IMPROVEMENTS.md actualizado

## 🔄 Code Review

- Se requiere al menos 1 revisión
- Todos los tests deben pasar
- Sin warnings de ESLint

## 📋 Checklist Antes de PR

- [ ] Código formateado con Prettier
- [ ] Tests pasando
- [ ] Sin console.log en producción
- [ ] Documentación actualizada
- [ ] Commit messages descriptivos

## ❓ Preguntas?

- Abre un issue con la etiqueta `question`
- Revisa issues cerrados similares
- Consulta la documentación

---

**¡Esperamos tu contribución!** 🚀
