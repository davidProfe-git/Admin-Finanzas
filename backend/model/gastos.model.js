const db = require("../config/db")
class GastosModel{

    static async consultarGastos(){
     const [resultados] = await db.query("SELECT * FROM movimiento")
     //[datos][metadatos]
      return resultados
    }

}

module.exports = GastosModel


