const { ejecutarConsulta } = require("../ObtenerPool")



const contratoFind = async ( cedula = '', dbkey, parametro = 'CEDULA') => {

    const sql = 'SELECT * FROM PW_BUSCONTRATO2(?, ?)'

    const contratos =await ejecutarConsulta( dbkey , sql , [parametro, cedula])

    return contratos ;
}

const cartera = async ( desde , hasta , filtro , dbkey) => {
    
    const sql = 'SELECT * FROM P_CONTRATOSCARTERA(?, ?, ?)'

    const contratosCartera = await ejecutarConsulta( dbkey , sql ,  [desde, hasta, filtro])

    return contratosCartera
}


const  beneficiarios = async ( contrato = '', dbKey) =>{

    const sql = 'SELECT * FROM P_BENEFICIARIOCONTRATO(?)'

    const beneficiarios = await ejecutarConsulta (dbKey , sql , contrato)

    return beneficiarios

}


const crearNovedadQuery = async ( contrato , novedad , usuario , dbKey) => {

    const sql = 'SELECT * FROM P_INSERTANOVEDAD(?, ?, ?)'

    const novedadCreada = await ejecutarConsulta (dbKey , sql , [contrato, novedad, usuario])

    return novedadCreada

}

const carteravencer = async ( dias , dbKey) => {

  const sql = 'SELECT * FROM P_CARTERAPORVENCER(?)'  

  const carteraVencer = await ejecutarConsulta (dbKey , sql , dias)

  return carteraVencer

}




module.exports ={
    contratoFind,
    cartera,
    beneficiarios,
    carteravencer,
    crearNovedadQuery
}