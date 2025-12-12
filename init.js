const mongoose = require('mongoose');
const Chat = require("./models/chat.js")

main().then(()=>{
    console.log("Connection successfull");
}).catch(err => console.log(err));
async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

let allChats=[
    {
    from:"Rahul",
    to:"Riya",
    msg: "Will you go with me for a coffee",
    created_at: new Date()
    },
    {
    from:"Mohit",
    to:"Maya",
    msg: "How Are you",
    created_at: new Date()
    },
    {
    from:"Maya",
    to:"Mohit",
    msg: "I am Fine what about you",
    created_at: new Date()
    },
    {
    from:"Mohit",
    to:"Maya",
    msg: "I am good will you go with me for a dinner",
    created_at: new Date()
    },
    {
    from:"Maya",
    to:"Mohit",
    msg: "yes Offcourse why not ",
    created_at: new Date()
    },

];
Chat.insertMany(allChats);

