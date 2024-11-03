const { response } = require('express');
const express = require('express');
const router = express.Router();
const dimensionController = require('../controllers/dimensionController');
// const auditorController = require('../controllers/auditorController');

// router.get('/add', auditorController.isAuthenticated, (req, res) => {
//     res.render('dimension/gestiondimension', {
//         usuarioActual: req.user.nombre
//     });
// });

router.get('/', (req, res) => {
    res.send('Pagina de dimensiones');
});

// router.get('/getAll', auditorController.isAuthenticated, async (req, res) => {
//     let dms = await dimensionController.getAll();
//     res.send(dms);
// })

// router.post('/', (req, res) => {
//     res.send('Home page');
// });

// router.post('/gestiondimension', auditorController.isAuthenticated, async (req, res) => {

//     const {nombre} = req.body;
//     const creador = req.user.usuario;

//     let add = await dimensionController.add(nombre.trim(), creador);
//     if (add!='ok') {
//         res.writeHead(400, {'Content-Type': 'aplication/json'});
//         res.end(JSON.stringify({
//             titulo: 'err',
//             mensaje: add
//         }));
//         return;
//     } else {
//         res.writeHead(200, {'Content-Type': 'aplication/json'});
//         res.end(JSON.stringify({
//             titulo: 'correcto', 
//             mensaje: 'Dimensión registrada correctamente'
//         })); 
//     }  
// });

// router.post('/remove', auditorController.isAuthenticated, async (req, res) => {
//     const {nombre} = req.body;
//     const usuario = req.user.usuario;
//     let eliminado = await dimensionController.remove(nombre,usuario);
//     if(eliminado && eliminado !="No tienes permisos para eliminar este elemento") {
//         res.writeHead(200, {'Content-Type': 'aplication/json'});
//         res.end(JSON.stringify({
//             titulo: 'correcto', 
//             mensaje: 'Dimensión borrada correctamente'
//         })); 
//     } else {
//         if(eliminado!="No tienes permisos para eliminar este elemento") eliminado = "No se ha podido eliminar la dimensión";
//         res.writeHead(400, {'Content-Type': 'aplication/json'});
//         res.end(JSON.stringify({
//             titulo: 'err', 
//             mensaje: eliminado,
//         })); 
//     }
// })

// router.post('/editar', auditorController.isAuthenticated, async(req, res) => {
//     const {nombre1, nombre2} = req.body;
//     let editado = await dimensionController.editar(nombre1.trim(), nombre2.trim());
//     let mensajeError = "";
//     if(editado=="El nombre de la dimensión ya existe") {
//         mensajeError = editado;
//     } else {
//         mensajeError = "Error al editar la dimensión";
//     }
//     if(editado.affectedRows==1) {
//         res.writeHead(200, {'Content-Type': 'aplication/json'});
//         res.end(JSON.stringify({
//             titulo: 'correcto', 
//             mensaje: 'Dimensión editada correctamente'
//         })); 
//     } else {
//         res.writeHead(400, {'Content-Type': 'aplication/json'});
//         res.end(JSON.stringify({
//             titulo: 'err', 
//             mensaje: mensajeError
//         })); 
//     }
// })

module.exports = router;