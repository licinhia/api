const express = require('express')
const api = express()
const ejs = require('ejs')
const nodemon = require('nodemon')
const dotenv = require('dotenv')
dotenv.config()
const ur1 = process.env.DATABASE_URL
const{ MongoClient } = require('mongodb')

api.set('view engine', 'ejs')

api.listen(3000, function(){
    console.log("o nosso servidor está na porta 3000")
})

api.get('/ler', (request, res)=>{
res.send("Olá mundo")
})