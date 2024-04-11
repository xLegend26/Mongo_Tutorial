const {MongoClient} = require('mongodb')

let dbConnection

module.exports = {
    //This functions job is to intially connect to a DB
    //'cb' is a argument which is a callback function. So later on in the future when we call this connectToDB function we pass in as an argument another function and essentially thats going to be a function that we want to run after the connect is established
    connectToDb: (cb) =>{
        //connect is a asycnronous function meaning it will take some time.
        MongoClient.connect('mongodb+srv://coaritej:022338@cluster0.blicmza.mongodb.net/bookstore')
        //It will return a promise that we can then tack a then method on to when this is complete.
        //Inside the function when this connection is complete we get acces to a value which we put into the argument called, client represents the value we get back when we connect to the DB.On that client object is a method called db. Which returns to us in essence the database connection or at least an interface thorugh which we can interact with the database where connected to.
    .then((client)=>{
        //we're going to extract that and store it in a variable called dbConnection
        dbConnection = client.db()
        return cb()
         })
         .catch(err => {
            console.log(err)
            return cb(err)
         })
    },
    //This functions job is to return our database connection once we connected to it
    getDB: () => dbConnection
}