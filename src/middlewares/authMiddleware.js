const jwt = require("jsonwebtoken");


const tokenVerify = (req, res, next) => {

    let token;
    const authHeader = req.headers.authorization || req.headers.Authorization;

    if(authHeader && authHeader.startsWith("Bearer")){
        token = authHeader.split(' ')[1];
    }

    if(!token){
        return res.status(401).json({
            message : "No Token, Access denied"
        })
    }

    try {
        const decode = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decode;
        next();
        
    } catch (error) {
        res.status(400).json({
            message : "Token Invalid"
        })
    }
}

module.exports = tokenVerify;