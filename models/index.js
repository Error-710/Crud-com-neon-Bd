import sequelize from "../config/database.js";
import { DataTypes } from "sequelize";
import UsuarioModel from "./Usuario.js";
import ProdutosModel from "./Produtos.js"

const Usuario = UsuarioModel(sequelize,DataTypes)
const Produtos = ProdutosModel(sequelize,DataTypes)

Usuario.hasMany(Produtos,{foreignKey:"usuarioId"})
Produtos.belongsTo(Usuario,{foreignKey:"usuarioId"})

export default {
    sequelize,
    Produtos,
    Usuario
}