//guardo el catalogo de la BD O Lo BUSCA esoto es para manejar la conexiones a las BD externas 


const DB_CATALOG = {};

const agregarBDCatalogo = async (basedatos) => {

  // si ya existe en memoria no consulta la BD
  if (DB_CATALOG[basedatos.id]) {
    return DB_CATALOG[basedatos.id];
  }



        DB_CATALOG[basedatos.id] = {
          host: basedatos.ip,
          port: Number(basedatos.puerto),
          user: "SYSDBA",
          password: "masterkey",
          database: basedatos.bd.replace(/\\\\/g, "\\"),
        };

        DB_CATALOG[basedatos.ID];

};

module.exports = { DB_CATALOG, agregarBDCatalogo };