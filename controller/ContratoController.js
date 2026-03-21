const { response, request, json } = require("express");
const {
  contratoFind,
  cartera,
  beneficiarios,
  crearNovedadQuery,
  carteravencer,
} = require("../database/queries/contratos");

// consulta en contrato por cedula
const consultarContrato = async (req = request, res = response) => {
  const cedula = req.query.cedula;

  if (!cedula) {
    return res.status(401).json({
      msg: "Debes de ingresar la cedula",
    });
  }

  try {
    const contrato = await contratoFind(cedula, req.dbKey);

    return res.status(200).json(contrato);
  } catch (error) {
    return res.status(500).json({
      msg: error.message,
    });
  }
};

const carteraContratos = async (req = request, res = response) => {
  const { desde, hasta, filtro = 'DIAS' } = req.query;

  if (!desde || !hasta) {
    return res.status(401).json({
      msg: "Debes Ingresar El Desde Y El Hasta",
    });
  }

  try {
    const data = await cartera(desde, hasta, filtro,req.dbKey);

    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({
      msg: error.message,
    });
  }
};

const benefeciarioContrato = async (req = request, res = response) => {
  const contrato = req.query.contrato;

  try {
    const data = await beneficiarios(contrato, req.dbKey);

    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({
      msg: error.message,
    });
  }
};

const crearNovedad = async (req = request, res = response) => {

   
  const { contrato, novedad } = req.body;


  if (!contrato || !novedad) {
    return res.status(401).json({
      msg: "Debe Ingresar Un Numero De Contrato O Una Novedad",
    });
  }

  const data = await contratoFind(contrato, req.dbKey, "CONTRATO");
  // validamos que exista el contrato
  if (!data) {
    return res.status(401).json({
      msg: "El COntrato Noº " + contrato + " No Existe",
    });
  }

  //crea una funcion para crear la novedad
  const novedadCreada = await crearNovedadQuery(
    contrato,
    novedad,
    req.usuario,
    req.dbKey
  );
  // no se pudo crear la novedad
  if (!novedadCreada) {
    return res.status(500).json({
      msg: "Error Al Crear La Novedad",
    });
  }
  return res.status(200).json({
    msg: "Novedad Creada Correctamente  con el id " + novedadCreada[0].idnovedad,
  });
};


const carteraPorVencer = async (req = request, res = response) => {

  try {

    const { dias = 5} = req.query; 
    
    const data = await carteravencer(dias, req.dbKey);

    return res.status(200).json(data);
} catch (error) {
  return res.status(500).json({
    msg: error.message,
  });
}

}

module.exports = {
  consultarContrato,
  carteraContratos,
  benefeciarioContrato,
  crearNovedad,
  carteraPorVencer
};
