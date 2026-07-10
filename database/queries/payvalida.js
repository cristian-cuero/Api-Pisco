const { ejecutarConsulta } = require("../ObtenerPool")



const payvalidaget = async (  dbkey) => {

    const sql = 'select  CODIGOCOMERCIO, EMAILCOMERCIO, FIXED_HASH, TIPOREFERENCIA, CODIGOCLIENTE, MENSAJE, USUARIO, CONTRASENA, IDCAJA, IDCOBRADOR, MESESCARTERA, APIKEY, APISECRET, CELULAR, MENSAJEPAGO, TIPOBUSQUEDA,  (select f.nombre from tblfuneraria f ) funeraria FROM TBLPAYCONFIGURACION '      

    const payvalida = await ejecutarConsulta( dbkey , sql )

    return payvalida    
    
}

module.exports ={
    payvalidaget
}