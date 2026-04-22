import { Sequelize } from "sequelize";
import dotenv from "dotenv";
import ProdutosModel from "../models/Produtos.js"

dotenv.config();

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  protocol: 'postgres',
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false,
    },
  },
});

sequelize.authenticate().then(()=>{
    console.log('bd conectado com sucesso')
}).catch((e) => {
    console.log("deu errado", e)
})



export default sequelize;
