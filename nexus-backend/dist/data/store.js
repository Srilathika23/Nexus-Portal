"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.db = void 0;
const uuid_1 = require("uuid");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
// Simulated XML/DB structure in-memory
class DataStore {
    constructor() {
        this.users = new Map();
        this.records = [];
        this.initialized = false;
    }
    async initialize() {
        if (this.initialized)
            return;
        const adminHash = await bcryptjs_1.default.hash('admin123', 10);
        const userHash = await bcryptjs_1.default.hash('user123', 10);
        const janeHash = await bcryptjs_1.default.hash('jane456', 10);
        const bobHash = await bcryptjs_1.default.hash('bob789', 10);
        const seedUsers = [
            {
                id: (0, uuid_1.v4)(),
                userId: 'admin',
                name: 'Alexandra Chen',
                email: 'admin@nexus.io',
                passwordHash: adminHash,
                role: 'Admin',
                department: 'Engineering',
                joinedDate: '2021-03-15',
                avatar: 'AC',
                status: 'active',
            },
            {
                id: (0, uuid_1.v4)(),
                userId: 'jdoe',
                name: 'John Doe',
                email: 'jdoe@nexus.io',
                passwordHash: userHash,
                role: 'General User',
                department: 'Marketing',
                joinedDate: '2022-07-01',
                avatar: 'JD',
                status: 'active',
            },
            {
                id: (0, uuid_1.v4)(),
                userId: 'jsmith',
                name: 'Jane Smith',
                email: 'jsmith@nexus.io',
                passwordHash: janeHash,
                role: 'General User',
                department: 'Sales',
                joinedDate: '2023-01-20',
                avatar: 'JS',
                status: 'active',
            },
            {
                id: (0, uuid_1.v4)(),
                userId: 'bwilson',
                name: 'Bob Wilson',
                email: 'bwilson@nexus.io',
                passwordHash: bobHash,
                role: 'General User',
                department: 'Operations',
                joinedDate: '2022-11-10',
                avatar: 'BW',
                status: 'inactive',
            },
        ];
        seedUsers.forEach(u => this.users.set(u.userId, u));
        this.records = [
            {
                id: (0, uuid_1.v4)(), title: 'Q4 Marketing Campaign', category: 'Marketing',
                status: 'In Progress', priority: 'High', assignedTo: 'jdoe',
                createdBy: 'admin', createdAt: '2024-10-01', updatedAt: '2024-11-15',
                description: 'Annual Q4 marketing push across all digital channels.',
                accessLevel: 'public', value: 45000,
            },
            {
                id: (0, uuid_1.v4)(), title: 'Infrastructure Upgrade', category: 'Engineering',
                status: 'Pending', priority: 'Critical', assignedTo: 'admin',
                createdBy: 'admin', createdAt: '2024-09-15', updatedAt: '2024-11-20',
                description: 'Migrate legacy systems to cloud-native architecture.',
                accessLevel: 'restricted', value: 120000,
            },
            {
                id: (0, uuid_1.v4)(), title: 'Sales Pipeline Review', category: 'Sales',
                status: 'Completed', priority: 'Medium', assignedTo: 'jsmith',
                createdBy: 'jsmith', createdAt: '2024-08-10', updatedAt: '2024-10-05',
                description: 'Quarterly review of all active sales opportunities.',
                accessLevel: 'public', value: 15000,
            },
            {
                id: (0, uuid_1.v4)(), title: 'Security Audit Report', category: 'Security',
                status: 'Completed', priority: 'Critical', assignedTo: 'admin',
                createdBy: 'admin', createdAt: '2024-07-01', updatedAt: '2024-08-30',
                description: 'Annual penetration testing and vulnerability assessment.',
                accessLevel: 'admin-only', value: 75000,
            },
            {
                id: (0, uuid_1.v4)(), title: 'HR Policy Update', category: 'HR',
                status: 'In Progress', priority: 'Low', assignedTo: 'bwilson',
                createdBy: 'admin', createdAt: '2024-11-01', updatedAt: '2024-11-25',
                description: 'Revise remote work and leave policies for 2025.',
                accessLevel: 'public', value: 5000,
            },
            {
                id: (0, uuid_1.v4)(), title: 'Product Roadmap 2025', category: 'Product',
                status: 'Pending', priority: 'High', assignedTo: 'admin',
                createdBy: 'admin', createdAt: '2024-11-10', updatedAt: '2024-11-28',
                description: 'Define strategic product direction for FY2025.',
                accessLevel: 'restricted', value: 0,
            },
            {
                id: (0, uuid_1.v4)(), title: 'Customer Onboarding Flow', category: 'Operations',
                status: 'In Progress', priority: 'Medium', assignedTo: 'bwilson',
                createdBy: 'bwilson', createdAt: '2024-10-15', updatedAt: '2024-11-22',
                description: 'Streamline new customer activation process.',
                accessLevel: 'public', value: 20000,
            },
            {
                id: (0, uuid_1.v4)(), title: 'Executive Compensation Plan', category: 'Finance',
                status: 'Pending', priority: 'High', assignedTo: 'admin',
                createdBy: 'admin', createdAt: '2024-11-20', updatedAt: '2024-11-28',
                description: 'Annual compensation review for C-suite executives.',
                accessLevel: 'admin-only', value: 500000,
            },
            {
                id: (0, uuid_1.v4)(), title: 'Brand Refresh Initiative', category: 'Marketing',
                status: 'Rejected', priority: 'Low', assignedTo: 'jdoe',
                createdBy: 'jdoe', createdAt: '2024-09-01', updatedAt: '2024-09-20',
                description: 'Proposal to update brand identity and style guide.',
                accessLevel: 'public', value: 30000,
            },
            {
                id: (0, uuid_1.v4)(), title: 'Data Governance Framework', category: 'Compliance',
                status: 'In Progress', priority: 'Critical', assignedTo: 'admin',
                createdBy: 'admin', createdAt: '2024-10-20', updatedAt: '2024-11-27',
                description: 'Implement GDPR and CCPA compliance protocols.',
                accessLevel: 'restricted', value: 60000,
            },
        ];
        this.initialized = true;
        console.log('✅ DataStore initialized with seed data');
    }
    findUserByUserId(userId) {
        return this.users.get(userId);
    }
    getAllUsers() {
        return Array.from(this.users.values()).map(({ passwordHash, ...u }) => u);
    }
    getUserById(id) {
        const u = Array.from(this.users.values()).find(u => u.id === id);
        if (!u)
            return undefined;
        const { passwordHash, ...rest } = u;
        return rest;
    }
    createUser(data) {
        const user = { ...data, id: (0, uuid_1.v4)() };
        this.users.set(user.userId, user);
        const { passwordHash, ...rest } = user;
        return rest;
    }
    updateUser(userId, data) {
        const user = this.users.get(userId);
        if (!user)
            return null;
        const updated = { ...user, ...data };
        this.users.set(userId, updated);
        const { passwordHash, ...rest } = updated;
        return rest;
    }
    deleteUser(userId) {
        return this.users.delete(userId);
    }
    getRecordsForUser(userId, role) {
        if (role === 'Admin')
            return this.records;
        return this.records.filter(r => r.accessLevel !== 'admin-only');
    }
    updateLastLogin(userId) {
        const user = this.users.get(userId);
        if (user) {
            user.lastLogin = new Date().toISOString();
            this.users.set(userId, user);
        }
    }
}
exports.db = new DataStore();
