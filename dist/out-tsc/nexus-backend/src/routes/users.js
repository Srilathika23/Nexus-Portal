import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { db } from '../data/store';
import { authMiddleware, adminMiddleware } from '../middleware/auth';
const router = Router();
const simulateDelay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
// GET /api/users?delay=ms  (Admin only)
router.get('/', authMiddleware, adminMiddleware, async (req, res) => {
    const delay = parseInt(req.query['delay']) || 0;
    if (delay > 0)
        await simulateDelay(Math.min(delay, 5000));
    const users = db.getAllUsers();
    return res.json({ users, total: users.length, fetchedAt: new Date().toISOString() });
});
// POST /api/users  (Admin only)
router.post('/', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const { userId, name, email, password, role, department, status } = req.body;
        if (!userId || !name || !email || !password || !role) {
            return res.status(400).json({ error: 'userId, name, email, password, role are required' });
        }
        if (!['General User', 'Admin'].includes(role)) {
            return res.status(400).json({ error: 'Role must be "General User" or "Admin"' });
        }
        const existing = db.findUserByUserId(userId);
        if (existing) {
            return res.status(409).json({ error: `User "${userId}" already exists` });
        }
        const passwordHash = await bcrypt.hash(password, 10);
        const initials = name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
        const newUser = db.createUser({
            userId,
            name,
            email,
            passwordHash,
            role: role,
            department: department || 'Unassigned',
            joinedDate: new Date().toISOString().split('T')[0],
            avatar: initials,
            status: status || 'active',
        });
        return res.status(201).json({ user: newUser, message: 'User created successfully' });
    }
    catch (err) {
        console.error('Create user error:', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
});
// PUT /api/users/:userId  (Admin only)
router.put('/:userId', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const { userId } = req.params;
        const { name, email, role, department, status, password } = req.body;
        const updateData = {};
        if (name)
            updateData['name'] = name;
        if (email)
            updateData['email'] = email;
        if (role && ['General User', 'Admin'].includes(role))
            updateData['role'] = role;
        if (department)
            updateData['department'] = department;
        if (status && ['active', 'inactive', 'suspended'].includes(status))
            updateData['status'] = status;
        if (password)
            updateData['passwordHash'] = await bcrypt.hash(password, 10);
        if (name) {
            updateData['avatar'] = name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
        }
        const updated = db.updateUser(userId, updateData);
        if (!updated) {
            return res.status(404).json({ error: 'User not found' });
        }
        return res.json({ user: updated, message: 'User updated successfully' });
    }
    catch (err) {
        console.error('Update user error:', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
});
// DELETE /api/users/:userId  (Admin only)
router.delete('/:userId', authMiddleware, adminMiddleware, (req, res) => {
    const { userId } = req.params;
    if (userId === req.user.userId) {
        return res.status(400).json({ error: 'Cannot delete your own account' });
    }
    const deleted = db.deleteUser(userId);
    if (!deleted) {
        return res.status(404).json({ error: 'User not found' });
    }
    return res.json({ success: true, message: `User "${userId}" deleted` });
});
export default router;
//# sourceMappingURL=users.js.map