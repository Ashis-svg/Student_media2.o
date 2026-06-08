import jwt from 'jsonwebtoken'
import db from "../config/db"

const protect = async (req, res, next) => {
    let token;

    // Check if a token is sent in the Authorization Header (Format: Bearer <token>)
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Get token from header
            token = req.headers.authorization.split(' ')[1];

            // Verify token payload using your JWT secret
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Fetch the user details from MySQL using the ID stored inside the token
            // We exclude the password for security
            const [users] = await db.execute('SELECT id, name, email, role FROM users WHERE id = ?', [decoded.id]);
            
            if (users.length === 0) {
                return res.status(401).json({ message: 'Not authorized, user not found' });
            }

            // ATTACH USER TO THE REQUEST OBJECT
            req.user = users[0]; 

            // Move on to the controller function!
            next(); 
            
        } catch (error) {
            console.error("Token verification failed:", error);
            return res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        return res.status(401).json({ message: 'Not authorized, no token provided' });
    }
};

module.exports = { protect };