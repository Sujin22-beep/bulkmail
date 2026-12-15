const express = require("express")
const cors = require("cors")
const app = express()
const mongoose = require("mongoose")

app.use(cors({origin:"https://bulkmail-red-one.vercel.app"}))
app.use(express.json())
const nodemailer = require("nodemailer");
mongoose.connect("mongodb+srv://Sujin:Sujin.s22@cluster0.b54xqup.mongodb.net/bulkmail")
.then(function(){
    console.log("Connected to DB")
}).catch(function(){
    console.log("Failed to connect")
})
const credential = mongoose.model("credential",{},"bulkmail")

app.get("/", (req, res) => {
    res.send("Bulk Email Backend is running successfully!")
})

app.post("/sendmail",function(req,res){
    var msg=req.body.msg
    var emaillist = req.body.emaillist

   credential.find().then(function(data){
    // Create a transporter using SMTP
const transporter = nodemailer.createTransport({
  service:"gmail",
    // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
    user:data[0].toJSON().user,
    pass:data[0].toJSON().pass,
  },

});
 new Promise(async function(resolve,reject){
    
    try{  
    for(var i=0;i<emaillist.length;i++){   
     await transporter.sendMail({
    from:"smartsujin22@gmail.com",
    to:emaillist[i],
    subject:"Message from bulk mail app",
    text:msg
}
)
console.log("Email sent to :" + emaillist)
}
resolve("Success")
}

  catch(error){
    reject("Failed")
  }

    })
    .then(function(){
        res.send(true)
    })
    .catch(function(){
        res.send(false)
    })


    console.log(data[0].toJSON())
})
.catch(function(error){
    console.log(error)
})

})
module.exports = app