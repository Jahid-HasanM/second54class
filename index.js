const { log } = require('console')
const express = require('express')
const app = express()
const port = 7000




app.listen(port, (err)=> {
    if(err)('server is error')
        console.log(`sercer is run on port ${port}`)
})


app.post('/login' , (req , res)=>{
    res.send('login page run')
})

app.post('/submit' , (req , res)=>{
    res.send('submit hole')
})