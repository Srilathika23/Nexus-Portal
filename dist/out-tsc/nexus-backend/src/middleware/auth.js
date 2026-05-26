import jwt from 'jsonwebtoken';
const JWT_SECRET = process.env.JWT_SECRET || 'nexus-secret-2024-xK9mP2qR';
export function generateToken(payload) {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: '8h' });
}
export function verifyToken(token) {
    return jwt.verify(token, JWT_SECRET);
}
export function authMiddleware(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) {
        res.status(401).json({ error: 'No token provided' });
        return;
    }
    try {
        req.user = verifyToken(token);
        next();
    }
    catch {
        res.status(403).json({ error: 'Invalid or expired token' });
    }
}
export function adminMiddleware(req, res, next) {
    if (req.user?.role !== 'Admin') {
        res.status(403).json({ error: 'Admin access required' });
        return;
    }
    next();
}
//# sourceMappingURL=auth.js.map