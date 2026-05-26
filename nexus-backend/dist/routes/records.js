"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const store_1 = require("../data/store");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
const simulateDelay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
// GET /api/records?delay=ms
router.get('/', auth_1.authMiddleware, async (req, res) => {
    try {
        const delay = parseInt(req.query['delay']) || 0;
        if (delay > 0) {
            // Demonstrate async processing with configurable delay
            await simulateDelay(Math.min(delay, 8000));
        }
        const records = store_1.db.getRecordsForUser(req.user.userId, req.user.role);
        const stats = {
            total: records.length,
            completed: records.filter(r => r.status === 'Completed').length,
            inProgress: records.filter(r => r.status === 'In Progress').length,
            pending: records.filter(r => r.status === 'Pending').length,
            rejected: records.filter(r => r.status === 'Rejected').length,
            totalValue: records.reduce((sum, r) => sum + r.value, 0),
        };
        return res.json({
            records,
            stats,
            accessLevel: req.user.role,
            fetchedAt: new Date().toISOString(),
            delayApplied: delay,
        });
    }
    catch (err) {
        console.error('Records error:', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
});
exports.default = router;
