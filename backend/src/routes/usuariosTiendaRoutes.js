const express=require('express');
const router=express.Router({mergeParams:true});
const protegerRuta=require('../middlewares/authMiddleware');
const { administrar } = require('../middlewares/rolTienda');
const ctrl=require('../controllers/usuariosTiendaController');

router.use(protegerRuta, administrar);
router.get('/', ctrl.listar);
router.post('/', ctrl.agregar);
router.post('/crear-empleado', ctrl.crearEmpleado);
router.delete('/:id', ctrl.eliminar);

module.exports=router;
