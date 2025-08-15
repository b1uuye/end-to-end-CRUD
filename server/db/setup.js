//External dependency imports
require('dotenv').config()

//Internal JS imports
const fs = require('fs')

//Imports defined by myself
const db = require('./connect')
const sql = fs.readFileSync('./server/db/countries.sql').toString()
const leads = fs.readFileSync('./server/db/leaders.sql').toString()

db.query(sql)
    .then((data) =>{
        db.end()
        console.log('Setup Complete 🌱')
    })
    .catch((error) => console.log(error))

db.query(leads)
    .then((data) =>{
        db.end()
        console.log('Setup 2 Complete 🌱')
    })
    .catch((error) => console.log(error))