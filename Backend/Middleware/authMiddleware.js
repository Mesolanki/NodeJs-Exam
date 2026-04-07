const jwt = require("jsonwebtoken");

const authenticate = (req, res, next) => {
    const token = req.headers["authorization"]?.split(" ")[1];

    if (!token) {
        return res.send({ message: "Access Denied. No token provided." });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        res.send({ message: "Invalid or expired token." });
    }
};

const authorizeAdmin = (req, res, next) => {
    if (req.user && req.user.role === "admin") {
        next();
    } else {
        res.send({ message: "Access Denied. Admin privilege required." });
    }
};

module.exports = { authenticate, authorizeAdmin };
