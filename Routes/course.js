const Router = require("express");
const {usermiddlewares} = require("../middlewares/usermiddlewares");
const {UserMOdel,CourseModel,PurchaseModel} = require("../db");
const courserouter = Router();

courserouter.post("/purchase",usermiddlewares , async function(req,res){
const userId = req.userId;
const courseId = req.body.courseId;

const purchase = await PurchaseModel.create({
    userId,
    courseId
})
res.json({
    message:"course successfully bought"
})
});
courserouter.get("/preview",async function(req,res){
const userId = req.userId;
 const courses = await CourseModel.find({});
res.json({
    courses
})
});

module.exports = {
    courserouter
}