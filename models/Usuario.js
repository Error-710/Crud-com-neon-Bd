export default (sequelize,DataTypes) => {
    const Usuario = sequelize.define("Usuario",{
        nome:{type:DataTypes.STRING, allowNull:false}
    })
    return Usuario
}