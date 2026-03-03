import { PrismaClient } from '@prisma/client';
import { env } from 'process';

const prisma = new PrismaClient({
    log: process.env.NODE_ENV === 'production' ? [] : ['query'],
    
});

export default prisma;