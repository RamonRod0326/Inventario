const express = require('express');
const app = express();

const inventarioRoutes = require('./routes/inventario');

app.use(express.json());

app.use('/inventario', inventarioRoutes);

app.listen(3000, () => {
    console.log('Servidor en el puerto 3000');
});
