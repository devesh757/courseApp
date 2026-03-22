const Router = require("express");
const{PurchaseModel,UserModel,CourseModel} = require("../db");
const{JWT_USER_PASSWORD} = require("../config");
const jwt = require("jsonwebtoken");
const {usermiddlewares} = require("../middlewares/usermiddlewares");
const userrouter = Router();

userrouter.post("/signup", async function(req,res){
const email = req.body.email;
const password = req.body.password;
const firstname = req.body.firtsname;
const lastname = req.body.lastname;

await UserModel.create({
    email:email,
    password:password,
    firsrname:firstname,
    lastname:lastname
})
res.json({
    message:"you are successfully signedup"
})
});
userrouter.post("/signin",function(req,res){
const email = req.body.email;
const password = req.body.password;

const user = UserModel.findOne({
    email:email
})
if(user){
    const token = jwt.sign({
        id:user._id
    },JWT_USER_PASSWORD)
    res.json({
        token:token
    })
}else{
    res.json({
        message:"username and password are incorrect"
    })
}

});

userrouter.get("/purchases",usermiddlewares,async function(req,res){
const userId = req.userId;
const purchases = await PurchaseModel.find({
    userId
}); 
const purchasescourses = await CourseModel.find({
    _id:{$in:purchases.map(x => x.courseId)}
})
res.json({
    purchases,
    purchasescourses
})
});

module.exports = {
    userrouter:userrouter
}