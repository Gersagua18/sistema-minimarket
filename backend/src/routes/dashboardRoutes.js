const express=require('express');
const router=express.Router({mergeParams:true});
const protegerRuta=require('../middlewares/authMiddleware');
const { administrar, miembro } = require('../middlewares/rolTienda');
const ctrl=require('../controllers/dashboardController');

router.get('/admin', protegerRuta, administrar, ctrl.admin);
router.get('/trabajador', protegerRuta, miembro, ctrl.trabajador);
router.get('/reportes/inventario', protegerRuta, administrar, ctrl.reporteInventario);
router.get('/reportes/ventas', protegerRuta, administrar, ctrl.reporteVentas);

module.exports=router;
