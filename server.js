import dotenv from "dotenv";
import express, { raw } from "express"
import db from "./models/index.js"

const {sequelize, Produtos, Usuario} = db

dotenv.config()
try {
    const sincronizar = async () => {
        await sequelize.sync({force:false});
        console.log("tabelas criadas");
    }
    sincronizar();
    
} catch (error) {
    console.log("erro ao fazer o sync com o banco")
}

const app = express()
app.use(express.json());


//pegando todos os produtos
app.get("/produtos", async(req,res)=>{
    const produtos = await Produtos.findAll({
        raw:true
    })
    res.json(produtos)
})

//pegando usuarios
app.get("/usuario", async(req , res) => {
    const usuarios = await Usuario.findAll({raw:true})
    res.json(usuarios)
})


//testando pegar produto pelo preço
app.get("/usuario/test", async(req,res)=>{
    const produtos = await Usuario.findAll({
        include : {
            model:Produtos,
            attributes:["nome"]
        }
    })
    res.json(produtos)
})


//Cadastrar novo produto
app.post("/produto/cadastrar",async(req,res) => {
    try {
        await Produtos.create({
            nome: req.body.nome,
            preco: req.body.preco,
            descricao: req.body.descricao,
            usuarioId: req.body.usuarioId
        })
        res.json({message:"produto cadastrado com sucesso"})
        
    } catch (error) {
        console.log("erro ao cadastrar produto")
    }
})


//cadastrar novo usuario
app.post("/usuario/cadastrar",async(req,res) => {
    try {
        await Usuario.create({
            nome: req.body.nome
        })
        res.json({message:"usuario cadastrado com sucesso"})
        console.log(req.body)

    } catch (error) {
        console.log("erro ao cadastrar usuario")
    }
})

app.delete("/usuario/del/:id",async (req,res) =>{
    const id = req.params.id
    await Usuario.destroy({
        where: {id: id}
    })

})

app.put("/usuario/atualizar/:id",async(req, res) =>{
    const id = req.params.id
    const {nome} = req.body
    await Usuario.update(
        {nome},
        {where:{id:id}}
    )
    
})

app.listen(process.env.PORT, () => {
    console.log('rodando servidor')
})