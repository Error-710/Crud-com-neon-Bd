export default (sequelize, DataTypes) => {
    const Produtos = sequelize.define("produtos",{
        nome:{type:DataTypes.STRING, allowNull:false},
        preco:{type:DataTypes.DOUBLE, allowNull:false},
        descricao:{type:DataTypes.TEXT, allowNull:false},
        usuarioId:{type:DataTypes.INTEGER, allowNull:false}
    })
    return Produtos
    
}