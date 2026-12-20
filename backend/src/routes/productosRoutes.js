const express=require('express');
const router=express.Router({mergeParams:true});
const protegerRuta=require('../middlewares/authMiddleware');
const ctrl=require('../controllers/productosController');

const { administrar } = require('../middlewares/rolTienda');

router.get('/', ctrl.listar);
router.get('/gestion', protegerRuta, administrar, ctrl.listarGestion);
router.get('/:id', ctrl.obtener);
router.post('/', protegerRuta, administrar, ctrl.crear);
router.put('/:id', protegerRuta, administrar, ctrl.actualizar);
router.delete('/:id', protegerRuta, administrar, ctrl.eliminar);
router.put('/:id/mover', protegerRuta, administrar, ctrl.mover);

module.exports=router;
