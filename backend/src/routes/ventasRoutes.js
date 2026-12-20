const express=require('express');
const router=express.Router({mergeParams:true});
const protegerRuta=require('../middlewares/authMiddleware');
const ctrl=require('../controllers/ventasController');

const { vender } = require('../middlewares/rolTienda');

router.use(protegerRuta, vender);
router.post('/', ctrl.registrar);
router.get('/', ctrl.listar);
router.get('/hoy', ctrl.ventasHoy);
router.get('/:id', ctrl.detalle);

module.exports=router;
