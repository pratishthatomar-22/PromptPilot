const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {  //next Moves execution to the next middleware or controller
    try {
        const authHeader = req.headers.authorization; //When the frontend calls a protected API, it sends the JWT token inside the request authorization headers.

        if (!authHeader || !authHeader.startsWith("Bearer ")) {  //!authHeader This checks whether the Authorization header is missing or empty For example, someone directly calls your API through Postman without providing a token. !authHeader.startsWith("Bearer ") This checks whether the Authorization header starts with "Bearer ". Why?Because we expect the token to be sent in this format:
            return res.status(401).json({
                message: "Not authorized, no token"
            });
        }

        const token = authHeader.split(" ")[1]; //JavaScript splits the string wherever it finds a space.

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET  //1. The secret key used to verify its signature. it checks token's sign is valid, has the token expired, has the token been modified?
        );

        req.user = decoded;  //Because now we know which user is making the request. We attach the decoded JWT payload to the request object.

        next(); //this tells express Authentication is successful. Continue to the next middleware or controller.

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

module.exports = protect;
