const mongoose = require('mongoose')
const dns = require('node:dns');

// Configure Google Public DNS to resolve MongoDB Atlas SRV records
dns.setServers(['8.8.8.8', '8.8.4.4']);

async function connectToDB(){
    try{
        await mongoose.connect(process.env.MONGO_URI)

        console.log("Connected to DB! :)")
    }
    catch(err){
        console.log("Connection to DB failed! :(", err)
    }
}

module.exports = connectToDB