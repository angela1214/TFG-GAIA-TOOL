#!/usr/bin/env node

require('dotenv').config(); // Cargar variables de entorno

var app = require('../app');
var debug = require('debug')('node-app:server');
var http = require('http');

/* Get port from environment and store in Express */

var port = normalizePort(process.env.BACKEND_PORT || '3000');
app.set('port', port);

/* Create HTTP server */

var server = http.createServer(app);

/* Listen on provided port, on all network interfaces */

server.listen(port);
server.on('error', handleError);
server.on('listening', handleListening);


/* Normalize a port into a number, string, or false  */

function normalizePort(val) {
  const port = parseInt(val, 10);
  return isNaN(port) ? val : (port >= 0 ? port : false);
}

/* Event listener for HTTP server "error" event */

function handleError(error) {
  if (error.syscall !== 'listen') {
    throw error;
  }

  var bind = typeof port === 'string' ? `Pipe ${port}` : `Port ${port}`;

  // handle specific listen errors with friendly messages
  switch (error.code) {
    case 'EACCES':
      console.error(`${bind} requires elevated privileges`);
      process.exit(1);
      break;
    case 'EADDRINUSE':
      console.error(`${bind} is already in use`);
      process.exit(1);
      break;
    default:
      throw error;
  }
}

/**
 * Event listener for HTTP server "listening" event.
 */

function handleListening() {
  const addr = server.address();
  console.log(addr)
  console.log(`Server listening on ${addr.address}${addr.port}`);
}
