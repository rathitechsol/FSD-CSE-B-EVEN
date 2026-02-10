import http from "http";
const server=http.createServer((req,res)=>{
    const url=req.url;
    if(url=="/"){
        res.write("Welcome to Home Page");
    }
    else if(url=="/about"){
        res.write("Welcome to About Page");
    }
    else if(url=="/contact"){
        res.write("Welcome to Contact Page");
    }
    else{
        res.write("Page Not Found");
    }
    res.end();

})
server.listen(4001,()=>{
    console.log("Server is running on port 4001");
});