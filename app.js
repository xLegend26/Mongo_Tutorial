const express = require('express')
const {connectToDb, getDb} = require('./db')


//app init & middleware

const app = express()
//DB connection
//Within this callback function if the connection was successful we want to then start listening to request to the express app because at this point we know we can communicate with the db. But if there are errors we dont want to that because we wont be able to process them correct without a working database connection. In both cases we fire a callback function but in the catch block if there is an error we passed in the error into te callback function when we called it meaning we can pass it into the argument
let db
connectToDb((err)=>{    
    if(!err){
        app.listen(3000,()=> {
            console.log("app listening on port 3000")
        })
        //once the connect is complete the the data base and we are listening to requests. We can update the db variable. We can set it equal to getDB which returns to us the db connection object that we need, because it this object that we're going to use in this file to interact with that database. To fetch data, update data, delete data, 
        db = getDb()
    }
})



//routes
app.get('/books',(req,res) =>{
    let books = []
    //the '.collection()' function is what we use to reference a specific collection in the database, and we just need to pass in whatever collection we need. In this case its books to refernce the books collection within the bookstore database. When we using node or javascript we have to use a method (collection) on the db  object to specify what collection we want to connect to and we pass that  a string. Then we use the .find() method to query.
    db.collection('books')
    //the find() method will return a cursor object.
        .find()
        //before we want to use one of those cursor methods is to use the sort method. This sort method will sort by author in alphebetically
        .sort({ author: 1 })
        //forEach() is async 
        .forEach(book => books.push(book))
        .then(() => {
            //returning a json response which is a array of book which will turn into a json string
            res.status(200).json(books)
        })
        .catch(() => {
            res.status(500).json({erorr:"Could not fetch the documents."})
        })
})

