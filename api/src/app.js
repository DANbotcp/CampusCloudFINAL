import express from "express";

import saludRouter from './routes/salud.routes.js';
import catalogoRouter from './routes/catalogo.rutes.js';
import estudiantesRouter from './routes/estudiantes.routes.js';
import serviciosRouter from './routes/servicios.routes.js';
import solicitudesRouter from './routes/solicitudes.routes.js';
import { manejarErrores } from "./middlewares/error.middleware.js";

const app = express();

app.use(express.json());

// Rutas existentes (MongoDB y Salud)
app.use(saludRouter);
app.use(catalogoRouter);

// Rutas SQL Server (Parte Relacional)
app.use(estudiantesRouter);
app.use(serviciosRouter);
app.use(solicitudesRouter);

// Registrar al final el middleware de errores
app.use(manejarErrores);

export default app;

//importar express, que se instaló previamente
// import express from "express";

// //importar el router de salud
// import saludRouter from './routes/salud.routes.js';
// import catalogoRouter from './routes/catalogo.rutes.js';
// import {manejarErrores} from "./middlewares/error.middleware.js"

// //crea una aplicacion express, a partir de este objeto
// // se podran configurar rutas y middlewares

// const app = express();

// //agrega un middleware que permite interpretar cuerpos JSON de las petiiones HTTP
// app.use(express.json());

// //usar el router de salud
// app.use(saludRouter);
// app.use(catalogoRouter);

// //registrar al final del middleware de errores
// app.use(manejarErrores)


// export default app;