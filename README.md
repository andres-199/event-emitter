# Event Emitter: Búsqueda Asíncrona

## 📚 ¿Qué enseña esta app?

Esta aplicación es un proyecto educativo que demuestra **conceptos fundamentales de Node.js**:

- **EventEmitter**: Cómo crear clases que heredan de EventEmitter para implementar el patrón Observer
- **Programación Asíncrona**: Manejo de operaciones asíncronas con async/await
- **Gestión de Eventos**: Emisión y escucha de eventos personalizados
- **Manejo de Errores**: Tratamiento de errores en operaciones asíncronas mediante eventos

## 🎯 ¿Qué hace?

La aplicación implementa una clase `Search` que:

1. Realiza búsquedas asíncronas simuladas usando una API mock
2. Emite eventos en diferentes etapas del proceso de búsqueda
3. Maneja errores de forma elegante mediante eventos

### Eventos emitidos:

- `SEARCH_STARTED` - Cuando inicia una búsqueda
- `SEARCH_SUCCESS` - Cuando la búsqueda se completa exitosamente
- `SEARCH_ERROR` - Cuando ocurre un error (término inválido o error de API)

## 🚀 Uso

```bash
# Instalar dependencias
npm install

# Ejecutar la aplicación
npm start

# Ejecutar tests
npm test
```

## 💡 Ejemplo de código

```javascript
const Search = require('./search');
const search = new Search();

// Escuchar eventos
search.on('SEARCH_STARTED', (term) => {
    console.log('Búsqueda iniciada:', term);
});

search.on('SEARCH_SUCCESS', (result) => {
    console.log(`Encontrados ${result.count} resultados para "${result.term}"`);
});

search.on('SEARCH_ERROR', (result) => {
    console.log(`Error: ${result.message}`);
});

// Realizar búsquedas
search.searchCount('test');
```

## 📝 Archivos principales

- `search.js` - Clase Search que extiende EventEmitter
- `index.js` - Ejemplo de implementación
- `mock-api.js` - API simulada para pruebas
