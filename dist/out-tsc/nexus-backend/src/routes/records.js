import { Router } from 'express';
import { db } from '../data/store';
import { authMiddleware } from '../middleware/auth';
const router = Router();
const simulateDelay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
// GET /api/records?delay=ms
router.get('/', authMiddleware, async (req, res) => {
    try {
        const delay = parseInt(req.query['delay']) || 0;
        if (delay > 0) {
            // Demonstrate async processing with configurable delay
            await simulateDelay(Math.min(delay, 8000));
        }
        const records = db.getRecordsForUser(req.user.userId, req.user.role);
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
export default router;
//# sourceMappingURL=records.js.map