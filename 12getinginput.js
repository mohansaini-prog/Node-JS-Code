// const fs = require('fs');


// const input = process.argv;
// if(input[2]=='add'){
//     fs.writeFileSync(input[3],input[4])
// }else if(input[2]=='remove')
// {
//     fs.unlinkSync(input[3])
// }else{
//     console.log("invalid input")
// }
const fs = require('fs');
const path = require('path');
const dirpath = path.join(__dirname,'file');
// for(i=0;i<5;i++)
//     {

//     fs.writeFileSync(dirpath+"/hello"+i+".txt","a simple tet file");

// }

fs.readdir(dirpath,(error,files)=>{
files.forEach((item)=>{
    console.log("file name is",item)
})
})