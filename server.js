const express = require('express')
const api = express()
const ejs = require('ejs')
const nodemon = require('nodemon')
const dotenv = require('dotenv')
const{ MongoClient } = require('mongodb')
dotenv.config()
const url = process.env.DATABASE_URL
//fazer query com _id do mongo
const ObjectId = require("mongodb").ObjectId
const client = new MongoClient(url)
let collection

api.set('view engine', 'ejs')
api.use(express.urlencoded({extended: true}))

api.get("/index", (req, res) => {
    res.render("index.ejs")
})


api.get('/ler', (request, res)=>{
res.send("Olá mundo")
})

api.post('/show', async (req, res)=>{
    await collection.insertOne({
        nome: req.body.nome,
        cpf: req.body.cpf,
        data: req.body.data,
        telefone: req.body.telefone
    }) 
    res.redirect('/show')
})

api.get('/show', async(req, res)=>{
    const crud = await collection.find().toArray()
    res.render('show.ejs', {crud})
})

//visualizar o editar
api.get('/edit/:id', async (req, res) => {
    const crud = await collection.find({_id: new ObjectId(req.params.id)}).toArray()
    res.render('edit.ejs', {crud})
})

//editar
api.post('/edit/:id', async(req, res) => {
    await collection.updateOne(
        { _id: new ObjectId(req.params.id)},
        {
            $set:{
       nome: req.body.nome,
        cpf: req.body.cpf,
        data: req.body.data,
        telefone: req.body.telefone
            }
    })
    res.redirect('/show')
})



//delete
api.get('/delete/:id', async(req, res) => {
    await collection.deleteOne({_id: new ObjectId(req.params.id)})
    res.redirect('/show')
})

//iniciar o banco de dados e o server
async function iniciar(){
    //conectar o mongodb
    await client.connect()
    const db = client.db('SafeWoman')
    collection = db.collection('crud')
    console.log("o nosso banco de dados foi iniciado")

    api.listen(3000, function(){
    console.log("o nosso servidor está na porta 3000")
})
} 
iniciar().catch(function(erro){
    console.error("Erro ao iniciar a aplicação + erro")
})