const pool = require("../config");


//Obtener Usuario 
const getUsersLogin = (username, password) => {

    return new Promise((resolve , reject) => {
        pool.get((err, db) => {
            if (err) return reject(err)
            let sql =  'SELECT * FROM P_USERAPI( ? , ?)'

            db.query(sql , [username, password], async ( err , result) => {
                if (err){
                    db.detach();
                    return reject(err)
                }
               
                if(!result[0].usuario ){
                    db.detach();
                    return resolve(null);
                }

                return resolve(result[0]);
            } )
        })
    })
}


///usuario por username
const getUsername = (username) => {
    return new Promise((resolve, reject) => {
      pool.get((err, db) => {
        if (err) return reject(err);
  
        const sql = "SELECT * FROM tblusuarios WHERE username = ?";
        db.query(sql, [username], async (err, result) => {
          if (err) {
            db.detach();
            return reject(err);
          }
  
          if (result.length === 0) {
            db.detach();
            return resolve(null); // Usuario no encontrado
          }
          if (result) {
            delete result[0].pwduser; // No devolver la contraseña
            db.detach();
            return resolve(result[0]);
            //
          } else {
            return resolve({});
          }
        });
      });
    });
  };
  

module.exports = {
    getUsersLogin,
    getUsername
}