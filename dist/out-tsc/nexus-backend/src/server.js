import express from 'express';
import cors from 'cors';
import { db } from './data/store';
import authRoutes from './routes/auth';
import usersRoutes from './routes/users';
import recordsRoutes from './routes/records';
const app = express();
const PORT = process.env['PORT'] || 3000;
// Middleware
app.use(cors({
    origin: ['http://localhost:4200', 'http://localhost:4201'],
    credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Request logger
app.use((req, _res, next) => {
    const ts = new Date().toISOString();
    console.log(`[${ts}] ${req.method} ${req.path}${req.query['delay'] ? ` (delay: ${req.query['delay']}ms)` : ''}`);
    next();
});
// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/records', recordsRoutes);
// Health check
app.get('/api/health', (_req, res) => {
    res.json({
        status: 'ok',
        service: 'Nexus API',
        version: '1.0.0',
        timestamp: new Date().toISOString(),
    });
});
// 404 handler
app.use((_req, res) => {
    res.status(404).json({ error: 'Route not found' });
});
// Boot
async function bootstrap() {
    await db.initialize();
    app.listen(PORT, () => {
        console.log(`\n🚀 Nexus API running on http://localhost:${PORT}`);
        console.log(`   Health: http://localhost:${PORT}/api/health\n`);
        console.log('   Demo credentials:');
        console.log('   Admin:  admin / admin123');
        console.log('   User:   jdoe  / user123\n');
    });
}
bootstrap();
//# sourceMappingURL=server.js.map