const http = require('http');
  http.createServer((req,resp)=>{

    resp.writeHead(200,{'Content-Type':'application\json'});
    resp.write(JSON.stringify({Name:'Mohan Saini',email:'mohansaini23421@gamil.com'}));
    
    resp.end();
  }).listen(6700);

