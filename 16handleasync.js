let a=20;
b =0;

let wiatingData = new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve(30)
    },2000)
})

wiatingData.then((data)=>{
    b=data;
    console.log(a+b)
})