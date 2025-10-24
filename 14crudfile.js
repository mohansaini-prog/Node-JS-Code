const fs = require('fs');
const path = require('path');
const dirpath= path.join(__dirname,'crud');

const filepath= dirpath+"/apple"+i+".txt";

// fs.writeFileSync(filepath,"a simple tet file");

fs.readFile(filepath,'utf8',(err,item)=>{
    console.log(item)
})