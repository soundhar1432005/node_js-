
// fs-file system, default 
const { log } = require('console');
const fs=require('fs')

// mkdir -make directory/ create directory 
// if(! fs.existsSync('./docs')){
// fs.mkdir('./docs',(err)=>{
//     if(err){
//         console.log(err.message);
//     }
//     else{
//         console.log("folder created")
//     }
// })
// console.log("here")
// }


//write file
// fs.writeFile('./docs/writefile.js',"hello guys",(err)=>{
//     if(err){
//         console.log(err.message)
//     }
//     else{
//         console.log("file written")
//     }
// })

//read file
// if(fs.existsSync('./docs/writefile.js')){
// fs.readFile('./docs/writefile.js',(err,data)=>{
//     if(err){
//         console.log(err.message)
//     }
//     else{
//         console.log(data.toString())
//       }
// })
// }
 
//delete file
if(fs.existsSync('./docs/writefile.js')){
 fs.unlink('./docs/writefile.js',(err)=>{
    if(err){
        console.log(err.message)
    }
     else console.log("file deleted")
 })
}

// remove directory
if(fs.existsSync('./docs')){
    fs.rmdir('./docs',(err)=>{
        if(err){
            console.log(err.message)
        }
        else console.log("Folder deleted")
    })
}