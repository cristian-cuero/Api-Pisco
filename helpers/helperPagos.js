const axios = require("axios");
const crypto = require("crypto").webcrypto;
const moment = require("moment");
const generateSHA512String = async (inputString) => {
  const encoder = new TextEncoder();
  const data = encoder.encode(inputString);

  const hashBuffer = await crypto.subtle.digest("SHA-512", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));

  return hashArray
    .map((b) => b.toString(16).padStart(2, "0").toUpperCase())
    .join("");
};

const crearOrdenPago = async (
  email,
  comercio,
  refPago,
  valor,
  descripcion,
  checksum,
) => {
  // Formato dd/MM/yyyy
  const hoy = new Date();
  const expiration = hoy.toLocaleDateString("es-CO", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  const data = {
    country: 343,
    email: email,
    merchant: comercio,
    order: refPago,
    money: "COP",
    amount: valor.toString(),
    description: descripcion,
    language: "es",
    recurrent: false,
    expiration: expiration,
    iva: "0",
    checksum: checksum,
  };

 
  try {
    const response = await axios.post(
      "https://api.payvalida.com/api/v3/porders",
      data,
      {
        headers: {
          "Content-Type": "application/json",
        },
      },
    );

    return response.data;
  } catch (error) {
    console.error(error.response ? error.response.data : error.message);
    throw error;
  }
};

const generarReferenciaPago = (data, payvalida, valor) => {
  let referencia = "";

  if (payvalida[0].tiporeferencia === "CEDULA") {
    referencia = data[0].cedula + moment().format("DDMMYYYYHHmm");
  } else {
    referencia = data[0].idcontrato + moment().format("DDMMYYYYHHmm");
  }
  const cadena =
    payvalida[0].emailcomercio +
    "343" +
    referencia +
    "COP" +
    valor.toString() +
    payvalida[0].fixed_hash;

  return { cadena, referencia };
};

const acortarUrl = async (url) => {
  try {
    let data  = JSON.stringify({
      url: url,
    });

    const response = await axios.post(
      "https://pws.piscotics.com:9066/ShortUrl/api/links/acortar",
      data,
      {
        headers: {
          accept: "application/json",
          "content-type": "application/json"
        },
      },
    );

    return response.data;

  } catch (error) {
    console.error(error.response ? error.response.data : error.message);
    throw error;
  }
};

module.exports = {
  generateSHA512String,
  crearOrdenPago,
  generarReferenciaPago,
  acortarUrl,
};
