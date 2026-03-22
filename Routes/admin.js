const Router = require("express");
const{UserModel,AdminModel,CourseModel} = require("../db");
const {JWT_ADMIN_PASSWORD} = require("../config");
const jwt = require("jsonwebtoken");
const {adminmiddlewares} = require("../middlewares/adminmiddlewares");
const adminrouter = Router();

adminrouter.post("/signup", async function(req,res){
const email = req.body.email;
const password = req.body.password;
const firstname = req.body.firstname;
const lastname = req.body.lastname;

await AdminModel.create({
    email: email,
    password:password,
    firstname: firstname,
    lastname: lastname
});
res.json({
    message:"you are successfully signedup"
})
});

adminrouter.post("/signin", function(req,res){
const email = req.body.email;
const password = req.body.password;

const admin =  AdminModel.findOne({
    email:email
}) 
if(admin){
    const token = jwt.sign({
        id:admin._id
    },JWT_ADMIN_PASSWORD);
    res.json({
        token:token
    })
}else{
    res.json({
        message:"Username are not found"
    })
}
});

adminrouter.post("/course",adminmiddlewares,async function(req,res){
    const adminId = req.userId;
const {title,description,price,imageUrl,CreatorId} = req.body;
 
const course = await CourseModel.create({
    title:title,
    description:description,
    price:price,
    imageUrl:imageUrl,
    CreatorId:adminId
})

res.json({
    message:"course created",
    courseId : course._id,
    CreatorId:adminId
})

});

adminrouter.put("/course",adminmiddlewares,async function(req,res){
const adminId = req.userId;

const{title,description,price,imageUrl,courseId} = req.body;
const course = await CourseModel.updateOne({
    _id:courseId,
    CreatorId:adminId
},{
    title:title,
    description:description,
    price:price,
    imageUrl:imageUrl
})
res.json({
message:"course updated",
courseId : course._id
})
});
adminrouter.get("/",adminmiddlewares,async function(req,res){
const adminId = req.userId;

const course = await CourseModel.findOne({
    CreatorId : adminId
})
res.json({
    message:"these are the courses",
    course
})
});

module.exports = {
    adminrouter
}