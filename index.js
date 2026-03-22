const express = require("express");
const mongoose = require("mongoose");
const app = express();

const{adminrouter} = require("./Routes/admin");
const{userrouter} = require("./Routes/user");
const{courserouter} = require("./Routes/course");

app.use(express.json());

app.use("/api/v1/admin",adminrouter);
app.use("/api/v1/user",userrouter);
app.use("/api/v1/course",courserouter);

async function main(){
    await mongoose.connect("mongodb+srv://yashsingh151105_db_user:AYa3ZVkfjO7AHPnp@cluster0.cjvwdm8.mongodb.net/courses-1");
    app.listen(3000);
    console.log("listening on port 3000");
}

main();
