const express=require('express');
const router=express.Router({mergeParams:true});
const protegerRuta=require('../middlewares/authMiddleware');
const { reponer, miembro } = require('../middlewares/rolTienda');
const ctrl=require('../controllers/inventarioController');

router.put('/productos/:idProducto/restock', protegerRuta, reponer, ctrl.restock);
router.get('/alertas', protegerRuta, miembro, ctrl.alertas);

module.exports=router;
