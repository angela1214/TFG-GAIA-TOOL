var createError = require('http-errors');     // Módulo para crear errores HTTP
var express = require('express');             // Framework para construir aplicaciones web
var path = require('path');                   // Módulo para manejar rutas de archivos
var cookieParser = require('cookie-parser');  // Middleware para analizar cookies
var logger = require('morgan');               // Middleware para registrar solicitudes HTTP
var cors = require('cors');

// Rutas
var usersRouter = require('./src/router/users');
var organizationsRouter = require('./src/router/organizations');
var indicatorsRouter = require('./src/router/indicators');
var procesessRouter = require('./src/router/procesess');
var factorsRouter = require('./src/router/factors');
var auditsRouter = require('./src/router/audits');

// Inicializa la aplicación Express
var app = express();

// Configuración del puerto (backend)
app.set('port', process.env.BACKEND_PORT || 3000);

// Configuración de middleware
app.use(logger('dev')); // Registra solicitudes en modo desarrollo
app.use(express.json()); // Analiza cuerpos de solicitudes JSON
app.use(express.json({limit: "10mb", extended: true}))
app.use(express.urlencoded({limit: "10mb", extended: true, parameterLimit: 50000}))
app.use(cookieParser()); // Habilita el análisis de cookies

app.use(express.static(path.join(__dirname, './public'))); // Sirve archivos estáticos desde la carpeta 'public'

// Configuración de rutas
app.use(cors({
  origin: 'http://localhost:5000',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
}));

app.use(usersRouter);
app.use(organizationsRouter);
app.use(indicatorsRouter);
app.use(procesessRouter);
app.use(factorsRouter);
app.use(auditsRouter);

app.get("/api/v1", (req, res) => {
  res.json({ message: "Hola desde el servidor!" });
});

// Captura errores 404 y los pasa al manejador de errores
app.use(function(req, res, next) {
  next(createError(404)); // Crea un error 404 si la ruta no se encuentra
});

// Manejador de errores
app.use(function(err, req, res, next) {
  // Configura locales, proporcionando el error solo en desarrollo
  res.locals.message = err.message; 
  res.locals.error = req.app.get('env') === 'development' ? err : {}; // Detalles del error solo en desarrollo

  // Establece el estado y renderiza la página de error
  res.status(err.status || 500); // Establece el código de estado HTTP
  res.json({ error: err.message });
});

module.exports = app;