const express = require('express');
const app= express();
app.get("",(req,resp)=>{
    resp.send(`<h1>Welcome to Home Page<h1><a href="/about" >go to about page</a>`);
});
app.get("/about",(req,resp)=>{
    resp.send(`
        <input type="text"placeholder="User name" />
        <button>click me</button>
        `);
});
app.get("/help",(req,resp)=>{
    resp.send("welcome to this help page");
})
app.listen(5000);