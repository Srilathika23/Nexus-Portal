"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const store_1 = require("../data/store");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
const simulateDelay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
// GET /api/users?delay=ms  (Admin only)
router.get('/', auth_1.authMiddleware, auth_1.adminMiddleware, async (req, res) => {
    const delay = parseInt(req.query['delay']) || 0;
    if (delay > 0)
        await simulateDelay(Math.min(delay, 5000));
    const users = store_1.db.getAllUsers();
    return res.json({ users, total: users.length, fetchedAt: new Date().toISOString() });
});
// POST /api/users  (Admin only)
router.post('/', auth_1.authMiddleware, auth_1.adminMiddleware, async (req, res) => {
    try {
        const { userId, name, email, password, role, department, status } = req.body;
        if (!userId || !name || !email || !password || !role) {
            return res.status(400).json({ error: 'userId, name, email, password, role are required' });
        }
        if (!['General User', 'Admin'].includes(role)) {
            return res.status(400).json({ error: 'Role must be "General User" or "Admin"' });
        }
        const existing = store_1.db.findUserByUserId(userId);
        if (existing) {
            return res.status(409).json({ error: `User "${userId}" already exists` });
        }
        const passwordHash = await bcryptjs_1.default.hash(password, 10);
        const initials = name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
        const newUser = store_1.db.createUser({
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
router.put('/:userId', auth_1.authMiddleware, auth_1.adminMiddleware, async (req, res) => {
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
            updateData['passwordHash'] = await bcryptjs_1.default.hash(password, 10);
        if (name) {
            updateData['avatar'] = name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
        }
        const updated = store_1.db.updateUser(userId, updateData);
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
router.delete('/:userId', auth_1.authMiddleware, auth_1.adminMiddleware, (req, res) => {
    const { userId } = req.params;
    if (userId === req.user.userId) {
        return res.status(400).json({ error: 'Cannot delete your own account' });
    }
    const deleted = store_1.db.deleteUser(userId);
    if (!deleted) {
        return res.status(404).json({ error: 'User not found' });
    }
    return res.json({ success: true, message: `User "${userId}" deleted` });
});
exports.default = router;
