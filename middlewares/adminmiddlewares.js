const jwt = require("jsonwebtoken");
const{JWT_ADMIN_PASSWORD} = require("../config");

function adminmiddlewares(req,res,next){
    const token = req.headers.token;
    const decodeddata = jwt.verify(token,JWT_ADMIN_PASSWORD);
    
    if(decodeddata){
        req.userId = decodeddata.id,
        next();
    }else{
        res.json({
            message:"credentials are incorrect"
        })
    }
}

module.exports = {
    adminmiddlewares
}