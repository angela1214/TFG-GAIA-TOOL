var createError = require('http-errors');     // Módulo para crear errores HTTP
var express = require('express');             // Framework para construir aplicaciones web
var path = require('path');                   // Módulo para manejar rutas de archivos
var cookieParser = require('cookie-parser');  // Middleware para analizar cookies
var logger = require('morgan');               // Middleware para registrar solicitudes HTTP
var cors = require('cors');

// Rutas
var userRouter = require('./router/user');

var businessRouter = require('./router/businessProcess');
var dimensionsRouter = require('./router/dimension');
var indicatorsRouter = require('./router/indicator');


// Inicializa la aplicación Express
var app = express();

app.set('port', process.env.PORT || 3000);

// Configuración de middleware
app.use(logger('dev')); // Registra solicitudes en modo desarrollo
app.use(express.json()); // Analiza cuerpos de solicitudes JSON
app.use(express.urlencoded({ extended: false })); // Analiza cuerpos de solicitudes URL-encoded
app.use(cookieParser()); // Habilita el análisis de cookies

app.use(express.static(path.join(__dirname, '../public'))); // Sirve archivos estáticos desde la carpeta 'public'

// Configuración de rutas
app.use(cors({
  origin: 'http://localhost:5000',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
}));

app.use(userRouter);
// app.use('/api/home', isAuthenticated, homeRouter); // Rutas para la página de home
// app.use('/api/businessProcess', isAuthenticated, businessRouter); // Rutas para la página de proceso de negocio
// app.use('/api/dimensions', isAuthenticated, dimensionsRouter); // Rutas para la página de dimensiones
// app.use('/api/indicators', isAuthenticated, indicatorsRouter); // Rutas para la página de indicadores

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