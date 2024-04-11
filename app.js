const express = require('express')
const {connectToDB, getDB} = require('./db')


//app init & middleware

const app = express()
//DB connection
//Within this callback function if the connection was successful we want to then start listening to request to the express app because at this point we know we can communicate with the db. But if there are errors we dont want to that because we wont be able to process them correct without a working database connection. In both cases we fire a callback function but in the catch block if there is an error we passed in the error into te callback function when we called it meaning we can pass it into the argument
let db
connectToDB((err)=>{
    if(!err){
        app.listen(3000,()=> {
            console.log("app listening on port 3000")
        })
        //once the connect is complete the the data base and we are listening to requests. We can update the db variable. We can set it equal to getDB which returns to us the db connection object that we need, because it this object that we're going to use in this file to interact with that database. To fetch data, update data, delete data, 
        db = getDB()
    }
})



//routes
app.get('/books',(req,res) =>{
    res.json({mssg:"Welcome to the API"})
})