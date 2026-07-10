const { Router } = require('express');
const { check } = require('express-validator');
const { consultarContrato, carteraContratos, benefeciarioContrato, novedadCreada, crearNovedad, carteraPorVencer, generarLinkPago } = require('../controller/ContratoController');
const { validarCampos } = require('../middleware/validarcampos');
const { validarJWT } = require('../middleware/validarJWT');



const router = new Router();

router.get('/consultaraAfiliado',  [
    check('cedula').notEmpty().withMessage('Debe Ingresar La Cedula'),
    validarCampos
], [validarJWT], consultarContrato )

router.get('/cartera',  [
    check('desde').notEmpty().withMessage('Debe Ingresar el meses en cartera desde'),
    check('hasta').notEmpty().withMessage('Debe Ingresar los meses en cartera hasta'),
    check('desde').isNumeric().withMessage('Desde Debe Ser Numerico'),
    check('hasta').isNumeric().withMessage('hasta Debe Ser Numerico'),
    check('hasta').custom((value, { req }) => {
        if (Number(value) < Number(req.query.desde)) {
          throw new Error('Hasta debe ser mayor o igual que Desde');
        }
        return true;
      }),
    validarCampos
], [validarJWT], carteraContratos )

router.get('/beneficiarios', [
    check('contrato').notEmpty().withMessage('Debe Ingresar el contrato'),
    validarCampos
], validarJWT,
benefeciarioContrato)


router.get('/cartera-por-vencer', [
    validarCampos
], validarJWT,
carteraPorVencer)


router.post('/crearNovedad' , [
  check('contrato').notEmpty().withMessage('Debe Ingresar el contrato'),
  check('novedad').notEmpty().withMessage('Debe Ingresar la novedad'),
  check('novedad').isLength({ min: 10, max: 400 }).withMessage( ' La Novedad debe tener mino 10 caracteres y maximo 400'),
  validarCampos
],validarJWT, crearNovedad) 


router.post('/crearLinkPago',[
  check('contrato').notEmpty().withMessage('Debe Ingresar el contrato'),
  check('valor').notEmpty().withMessage('Debe Ingresar el valor'),
  check('valor').isNumeric().withMessage('El valor debe ser numerico'),
  validarCampos
],validarJWT, generarLinkPago)
module.exports = router;