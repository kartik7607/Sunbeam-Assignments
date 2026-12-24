const express = require('express')

const app = express()

const {
    getAllUsers
} = require('./queries')

app.use(express.json())

app.get('/users',async (req,res)=>{

    try{
        const users = await getAllUsers()

        res.status(200).json(users)

    }catch(err){
        res.status(500).json({error: err.message})
        }

})

const {
    getUserById
} = require('./queries')

app.use(express.json())

app.get('/users1',async (req,res)=>{

    try{
        const users1 = await getUserById(1)

        res.status(200).json(users1)

    }catch(err){
        res.status(500).json({error: err.message})
        }

})

const {
    getusersByEmail
} = require('./queries')

app.use(express.json())

app.get('/users2',async (req,res)=>{

    try{
        const users2 = await getusersByEmail("kartik518p@gmail.com")

        res.status(200).json(users2)

    }catch(err){
        res.status(500).json({error: err.message})
        }

})

const {
    createUser
} = require('./queries')

app.use(express.json())

app.post('/users',async (req,res)=>{

    try{
        const users = await createUser("kartik patil","kartik@gmail.com","kartik",9322628425,"director","staff","active")

        res.status(200).json(users)

    }catch(err){
        res.status(500).json({error: err.message})
        }

})


const {
    updateUser
} = require('./queries')

app.use(express.json())

app.put('/users',async (req,res)=>{

    try{
        const users = await updateUser(6,"Kartik Ajay Patil","123455678","director")

        res.status(200).json(users)

    }catch(err){
        res.status(500).json({error: err.message})
        }

})

const {
    UpdateUserStatus
} = require('./queries')

app.use(express.json())

app.put('/users1',async (req,res)=>{

    try{
        const users1 = await UpdateUserStatus(2,"active")

        res.status(200).json(users1)

    }catch(err){
        res.status(500).json({error: err.message})
        }

})



app.listen(4500, () => {

    console.log("Server running on http://localhost:4500");

});