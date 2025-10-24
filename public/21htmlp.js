const express = require('express');
const path = require('path');

const app = express();
const publicPath = path.join(__dirname,'public');
appluse(express.static(publicPath));

app.get('/', (_,req,res) =>{
    resp.sendFile(path.join(publicPath,'21htmlp.html'));
    });
    app.get('/', (_,req,res) =>{
        resp.sendFile(path.join(publicPath,'default.html'));
        });
        app.get('/', (_,req,res) =>{
            resp.sendFile(path.join(publicPath,'home.html'));
            });


app.listen(5000, ()    => {
    console.log("server id runing on home page");
})  ;