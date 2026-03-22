const jwt = require("jsonwebtoken");
const {JWT_USER_PASSWORD} = require("../config");

 function usermiddlewares(req,res,next){
    const token = req.headers.token;
    const decodeddata = jwt.verify(token,JWT_USER_PASSWORD);

    if(decodeddata){
        req.userId = decodeddata.id;
        next();
    }else{
        res.json({
            message:"incorrect credentials"
        })
    }
}

module.exports = {
    usermiddlewares
}
