const express = require("express");

const cors = require("cors");
const { dbConnections } = require("../database/dbjs");

class Server {
  constructor() {
    this.app = express();
    this.port = process.env.port;
    // paths de rutas
    this.paths = {
      usuarios: "/ApiPisco/api/users",
      contratos: "/ApiPisco/api/contrato",
    };
    this.middleware();
    this.conectarDD();
    this.routes();
  }

  //para que escuche
  listen() {
    this.app.listen(this.port, () => {
      console.log(`Backend corriendo en http://localhost:${this.port}`);
    });
  }

  async conectarDD() {
    await dbConnections();
  }

  middleware() {
    // uso de cors
    this.app.use(cors());

    this.app.use(express.json());
  }

  routes() {
    this.app.use(this.paths.usuarios, require("../router/User"));
    this.app.use(this.paths.contratos, require("../router/contrato"));
  }
}

module.exports = Server;
