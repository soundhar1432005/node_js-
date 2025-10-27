const http=require('http')
const fs=require('fs')

const server=http.createServer((req,res)=>
{
    res.setHeader('content-type','text/html')
    console.log(req.url);
    let path='./docs/';
    if(req.url=='/'){
        path+='index.html';
        res.statusCode=200;
    }else if(req.url=='/home'){
        res.setHeader('Location','/');
        res.statusCode=301;}
    else if(req.url=='/about'){
        path+='/about.html';
        res.statusCode=200;}
    else if(req.url=='/join'){
        path+='/join.html';
        res.statusCode=200;}
     else{
        path+='/notfound'
        res.statusCode=404;}
    fs.readFileSync(path,(err,data)=>{
        if(err){
            console.log(err.message);
        }
        else{
            res.end(data)

        }
    })
}
  
)
server.listen(3000,'localhost',()=>
{
    console.log("server is lstenning")
}
)  









