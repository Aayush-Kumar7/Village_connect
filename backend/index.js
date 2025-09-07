require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const bodyparser = require("body-parser");
const cors = require("cors");


import 'C:/Users/aayush kumar/Desktop/village connect/frountend/src/index.css';
const{ AnnmessModel}=require('./model/AnnmesModel');

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;

const app = express();

app.use(cors());
app.use(bodyparser());

app.get("/Announcements",async(req,res)=>{
    
        let allAnnouncement = await  AnnmessModel.find({});
    res.json( allAnnouncement);
  
//    res.send("done position");
});


app.listen(PORT,  ()=>{
    console.log("app started");
    mongoose.connect(uri);
    console.log("mongoDB");
});





//   let tempPosition=[
//   {
//     date:" 12/5/2005",
//     msg: "All of you are informed that an eye doctor is coming to the village tomorrow, if he needs treatment then he can be treated free of cost.",
//     time: "5:44",
   
//   },
//   {
//     date: "12/6/2004",
//     msg: "Kamdar Sahab has come to the village, those who want to get a ganna written can get it written at the Panchayat house.",
//     time: "2:30",
//   },
//     {
//     date: "08/7/2004",
//     msg: "गांव में कामदार साहब आए हैं जिनको गानना लिखवाना है लिखवा सकते हैं पंचायत घर ",
//     time: "2:10",
//   },
//     {
//     date: "16/7/2004",
//     msg: "आप सभी को सूचित किया जाता है कि कल गांव में  आंखों के डॉक्टर आ रहे हैं इसको इलाज करना है कर सकते हैं इलाज फ्री हो",
//     time: "2:42",
//   },
//     {
//     date: "11/8/2004",
//     msg: "This is an important warning that the water level of River Yamuna is rising, and residents of village Ranipur are advised to be cautious and not to venture into riverside areas until the river level subsides",
//     time: "6:30",
//   },
// ];
  

// tempPosition.forEach((item)=>{
//   let newannmess=new AnnmessModel({
      
//     date:item.date,
//     time:item.time,
//     msg: item.msg,
  
//   });
//  newannmess.save();
// });