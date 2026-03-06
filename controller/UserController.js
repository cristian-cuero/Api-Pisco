const { response, request, json } = require("express");
const { agregarBDCatalogo } = require("../database/catalogoBD");
const { getUsersLogin } = require("../database/queries/user");
const { generarJWT } = require("../helpers/generarWTK");

const auth = async (req = request, res = response) => {
  const { username, password } = req.body;

  try {
    const user = await getUsersLogin(username, password);
    
    if (!user) {
      return res.status(401).json({
        msg: "Usuario O COntraseña Invalida",
      });
    }

    await agregarBDCatalogo(user);

    const payload = await generarJWT(user.usuario, user.id);

    return res.status(200).json({
      usuario: user.usuario,
      nombre: user.nombre,
      token: payload,
    });
  } catch (error) {
    return res.status(500).json({
      msg: error.message,
    });
  }
};

module.exports ={auth}