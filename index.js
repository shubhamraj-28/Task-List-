const express = require('express');
const path = require('path');
const app = express();
const fs = require('fs');

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.set('view engine','ejs');
app.use(express.static(path.join(__dirname,"public")));
app.get("/",(req,res)=>{
    fs.readdir(`./files`,function(err,files){
         res.render("index",{files: files});
    })
   
})

app.post("/create",(req,res)=>{
    fs.writeFile(`./files/${req.body.title.split(" ").join("")}`,req.body.detail,(err)=>{
        res.redirect("/")
    })
}
  )


app.listen(3000,()=>console.log("It is running"));