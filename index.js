const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const Chat = require("./models/chat.js");
const methodOverride = require('method-override');


mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");

const port = 8080;

// view engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(methodOverride('_method'));

// static files
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));


// mongo connection
mongoose.connect("mongodb://127.0.0.1:27017/whatsapp", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.log("❌ MongoDB connection error:", err));


// routes
app.get("/", (req, res) => {
  res.send("root is running");
});

// show all chats
app.get("/chats", async (req, res) => {
  let chats = await Chat.find();
  res.render("index", { chats });
});

// new chat form
app.get("/chats/new", (req, res) => {
  res.render("new");
});

// create chat
app.post("/chats", async (req, res) => {
  try {
    console.log("FORM DATA 👉", req.body); // check form data

    const { from, to, msg } = req.body;

    const newChat = new Chat({
      from,
      to,
      msg,
      created_at: new Date()  // optional, schema default bhi chalega
    });

    const saved = await newChat.save();
    console.log("SAVED CHAT 👉", saved);

    res.redirect("/chats"); // redirect to chat list

  } catch (err) {
    console.log("❌ SAVE ERROR 👉", err.message);
    res.status(500).send("Error saving chat: " + err.message);
  }
});
// edit rout
app.get("/chats/:id/edit", async (req, res) => {
  try {
    const chat = await Chat.findById(req.params.id);
    if (!chat) return res.send("Chat not found");
    res.render("edit", { chat });  // ❌ error if edit.ejs missing
  } catch (err) {
    res.send("Error: " + err.message);
  }
});


app.put("/chats/:id", async (req, res) => {
  try {
    const { from, to, msg } = req.body;
    await Chat.findByIdAndUpdate(req.params.id, { from, to, msg });
    res.redirect("/chats");
  } catch (err) {
    console.log("❌ UPDATE ERROR 👉", err.message);
    res.status(500).send("Error updating chat: " + err.message);
  }
});

// delete route
app.delete("/chats/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const deletedChat = await Chat.findByIdAndDelete(id);
    console.log("🗑️ Deleted Chat 👉", deletedChat);

    res.redirect("/chats");
  } catch (err) {
    console.log("❌ DELETE ERROR 👉", err.message);
    res.status(500).send("Error deleting chat");
  }
});




// server
app.listen(port, () => {
  console.log(`✅ Server running at http://localhost:${port}`);
});
