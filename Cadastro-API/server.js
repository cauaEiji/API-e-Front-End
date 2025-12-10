import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import pkg from '@prisma/client'
const { PrismaClient } = pkg

const app = express()
app.use(express.json())
app.use(cors())

const prisma = new PrismaClient()

app.post('/usuarios', async (req, res) => {
    
    await prisma.user.create({
        data:{
            email: req.body.email,
            name: req.body.name,
            age: req.body.age
 
        }
    })
    res.status(201).json(req.body)
})

app.get('/usuarios', async (req, res) => {
    const users = await prisma.user.findMany()
    res.status(200).json(users)
})

app.put('/usuarios/:id', async (req, res) => {
    
    await prisma.user.update({
        where: {
            id: req.params.id
        },
        data:{
            email: req.body.email,
            name: req.body.name,
            age: req.body.age
 
        }
    })
    res.status(201).json(req.body)
})

app.delete('/usuarios/:id', async (req, res) => {
    await prisma.user.delete({
        where:{
            id: req.params.id
        }
    })
    res.status(200).json({message: 'Usuário deletado com sucesso!!'})
})

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000')
})

/*
Criar nossa API DE USUARIOS

-CRIAR USUARIOS
-LISTAR TODOS OS USUARIOS
-EDITAR USUARIO
-DELETAR USUARIO
*/

