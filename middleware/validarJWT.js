const { response, request } = require('express');
const jwt = require('jsonwebtoken');
const { getPool } = require('../database/FirebirdPoolFactory');
const { getUsername } = require('../database/queries/User');



const validarJWT = async( req = request, res = response, next ) => {

    const token = req.header('x-token');
   

    if ( !token ) {
        return res.status(401).json({
            msg: 'No hay token en la petición'
        });
    }

    try {
        
        //console.log(token)
       
        const payload = jwt.verify(token, process.env.SECRETORPRIVATEKEY);
        
        

        if (!payload.bd) {
            return res.status(400).json({ msg: "Token sin BD asociada" });
          }
          
        const usuario = await getUsername(payload.username)

        if( !usuario ) {
            return res.status(401).json({
                msg: 'Token no válido - usuario no existe DB'
             })
        }

        // // Verificar si el uid tiene estado true
        if ( usuario.ESTADO === 1 ) {
            return res.status(401).json({
                msg: 'Token no válido - usuario con estado: false'
            })
        }
         
           // 🔥 Pool dinámico según la BD del token
        getPool(payload.bd);
         req.dbKey =  payload.bd
         req.usuario = payload.username

         next();

    } catch (error) {

        console.log(error);
        res.status(401).json({
            msg: 'Token no válido'
        })
    }

}




module.exports = {
    validarJWT
}