const express = require('express')
const cors = require('cors')

const countryRouter = require('./routers/countries')
const logger = require('./middleware/logger')

const app = express()
app.use(express.json())
app.use(cors())
app.use(logger)

app.use("/countries", countryRouter)


//index: GET - countries/ (SELECT)✅
//show: GET - countries/:name/ (SELECT)✅
//create: POST - countries/ (INSERT)
//update: PATCH - countries/:name/ (UPDATE)
//destroy: DELETE - countries/:name/ (DELETE)

module.exports = app