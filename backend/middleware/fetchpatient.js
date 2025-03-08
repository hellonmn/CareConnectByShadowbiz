var jwt = require("jsonwebtoken");
const JWT_SECRET = "namanIsAGood$Boyy@7665";

const fetchpatient = (req, res, next)=>{
    
    const token = req.header('auth-token');
    if(!token){
        res.status(401).send('Unauthorised Access');
    }
    try {
        const data = jwt.verify(token, JWT_SECRET);
        req.user = data.user;
        next();
    } catch (error) {
        res.status(401).send('Unauthorised Access');
    }
}

module.exports = fetchpatient;