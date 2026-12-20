const express=require('express');
const router=express.Router({mergeParams:true});
const ctrl=require('../controllers/anaquelesController');

const protegerRuta = require('../middlewares/authMiddleware');
const { administrar } = require('../middlewares/rolTienda');

router.post('/', protegerRuta, administrar, ctrl.guardar);
router.put('/:id', protegerRuta, administrar, ctrl.guardar);
router.get('/', ctrl.listar);
router.get('/:id/productos', ctrl.productos);

module.exports=router;
