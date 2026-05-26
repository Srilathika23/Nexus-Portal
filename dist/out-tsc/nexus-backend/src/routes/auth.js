import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { db } from '../data/store';
import { generateToken, authMiddleware } from '../middleware/auth';
const router = Router();
// Simulate async delay utility
const simulateDelay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
// POST /api/auth/login
router.post('/login', async (req, res) => {
    try {
        const { userId, password, delay = 0 } = req.body;
        if (!userId || !password) {
            return res.status(400).json({ error: 'userId and password are required' });
        }
        // Simulate configurable API delay (demonstrates async processing)
        if (delay > 0) {
            await simulateDelay(Math.min(delay, 5000));
        }
        const user = db.findUserByUserId(userId);
        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        if (user.status === 'suspended') {
            return res.status(403).json({ error: 'Account suspended. Contact administrator.' });
        }
        const isValid = await bcrypt.compare(password, user.passwordHash);
        if (!isValid) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        db.updateLastLogin(userId);
        const token = generateToken({
            userId: user.userId,
            id: user.id,
            role: user.role,
            name: user.name,
        });
        const { passwordHash, ...safeUser } = user;
        return res.json({
            success: true,
            token,
            user: safeUser,
            expiresIn: '8h',
        });
    }
    catch (err) {
        console.error('Login error:', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
});
// GET /api/auth/me
router.get('/me', authMiddleware, async (req, res) => {
    try {
        const user = db.getUserById(req.user.id);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        return res.json({ user });
    }
    catch (err) {
        return res.status(500).json({ error: 'Internal server error' });
    }
});
// POST /api/auth/logout
router.post('/logout', authMiddleware, (_req, res) => {
    // JWT is stateless; client clears token
    return res.json({ success: true, message: 'Logged out successfully' });
});
export default router;
//# sourceMappingURL=auth.js.map