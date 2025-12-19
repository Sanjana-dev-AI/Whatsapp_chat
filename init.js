const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
  console.log("connection successful");

  const chats = [
    {
      from: "neha",
      to: "priya",
      msg: "send me your exam sheets",
      created_at: new Date(),
    },
    {
      from: "priya",
      to: "neha",
      msg: "ok, I will send it today",
      created_at: new Date(),
    },
    {
      from: "rahul",
      to: "ankit",
      msg: "bhai notes mile kya?",
      created_at: new Date(),
    },
    {
      from: "ankit",
      to: "rahul",
      msg: "haan kal de dunga",
      created_at: new Date(),
    },
    {
      from: "pooja",
      to: "sneha",
      msg: "college kab khul raha hai?",
      created_at: new Date(),
    },
    {
      from: "sneha",
      to: "pooja",
      msg: "next week se",
      created_at: new Date(),
    },
    {
      from: "amit",
      to: "rohit",
      msg: "project submit kar diya?",
      created_at: new Date(),
    },
    {
      from: "rohit",
      to: "amit",
      msg: "aaj raat karunga",
      created_at: new Date(),
    },
    {
      from: "neha",
      to: "rahul",
      msg: "assignment bhej dena",
      created_at: new Date(),
    },
    {
      from: "rahul",
      to: "neha",
      msg: "mail check karo",
      created_at: new Date(),
    },
    {
      from: "priya",
      to: "sneha",
      msg: "movie plan bane?",
      created_at: new Date(),
    },
    {
      from: "sneha",
      to: "priya",
      msg: "weekend pakka",
      created_at: new Date(),
    },
    {
      from: "ankit",
      to: "pooja",
      msg: "fees pay ho gayi?",
      created_at: new Date(),
    },
    {
      from: "pooja",
      to: "ankit",
      msg: "haan kal hi",
      created_at: new Date(),
    },
    {
      from: "amit",
      to: "neha",
      msg: "exam syllabus bhejo",
      created_at: new Date(),
    }
  ];

  await Chat.insertMany(chats);
  console.log("Chats inserted successfully");

  mongoose.connection.close();
}

main().catch(err => console.log(err));
