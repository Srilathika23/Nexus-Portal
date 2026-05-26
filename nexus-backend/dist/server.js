"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const store_1 = require("./data/store");
const auth_1 = __importDefault(require("./routes/auth"));
const users_1 = __importDefault(require("./routes/users"));
const records_1 = __importDefault(require("./routes/records"));
const app = (0, express_1.default)();
const PORT = process.env['PORT'] || 3000;
// Middleware
app.use((0, cors_1.default)({
    origin: ['http://localhost:4200', 'http://localhost:4201'],
    credentials: true,
}));
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// Request logger
app.use((req, _res, next) => {
    const ts = new Date().toISOString();
    console.log(`[${ts}] ${req.method} ${req.path}${req.query['delay'] ? ` (delay: ${req.query['delay']}ms)` : ''}`);
    next();
});
// Routes
app.use('/api/auth', auth_1.default);
app.use('/api/users', users_1.default);
app.use('/api/records', records_1.default);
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
    await store_1.db.initialize();
    app.listen(PORT, () => {
        console.log(`\n🚀 Nexus API running on http://localhost:${PORT}`);
        console.log(`   Health: http://localhost:${PORT}/api/health\n`);
        console.log('   Demo credentials:');
        console.log('   Admin:  admin / admin123');
        console.log('   User:   jdoe  / user123\n');
    });
}
bootstrap();
