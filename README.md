# API Inventario del Aventurero

API hecha con Node.js y Express para manejar los objetos del inventario de un aventurero.

## Como correrlo

```
npm install
npm start
```

Corre en http://localhost:3000

## Rutas

- `POST /inventario` - agrega un objeto. Body: `{ "nombre": "Arco largo", "tipo": "ARMA", "cantidad": 1, "valor": 180 }`
- `GET /inventario` - muestra todos los objetos
- `PUT /inventario/:id/usar` - usa una unidad del objeto, si llega a 0 se elimina
