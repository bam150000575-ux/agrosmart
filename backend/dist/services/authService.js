import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../config/prisma.js';
import { ENV } from '../config/env.js';
export const registerUser = async (data) => {
    const existingUser = await prisma.user.findUnique({
        where: { email: data.email.toLowerCase() },
    });
    if (existingUser) {
        throw new Error('Email sudah terdaftar. Silakan gunakan email lain atau login.');
    }
    const hashedPassword = await bcrypt.hash(data.password, 10);
    const newUser = await prisma.user.create({
        data: {
            email: data.email.toLowerCase(),
            password: hashedPassword,
            fullName: data.fullName,
            location: data.location || 'Pasuruan, Jawa Timur',
            role: 'FARMER',
        },
        select: {
            id: true,
            email: true,
            fullName: true,
            role: true,
            location: true,
            avatarUrl: true,
            createdAt: true,
        },
    });
    const token = jwt.sign({ userId: newUser.id, email: newUser.email, role: newUser.role }, ENV.JWT_SECRET, { expiresIn: '7d' });
    return { token, user: newUser };
};
export const loginUser = async (data) => {
    const user = await prisma.user.findUnique({
        where: { email: data.email.toLowerCase() },
    });
    if (!user) {
        throw new Error('Email atau kata sandi tidak valid.');
    }
    const isPasswordValid = await bcrypt.compare(data.password, user.password);
    if (!isPasswordValid) {
        throw new Error('Email atau kata sandi tidak valid.');
    }
    const token = jwt.sign({ userId: user.id, email: user.email, role: user.role }, ENV.JWT_SECRET, { expiresIn: '7d' });
    const { password: _, ...userWithoutPassword } = user;
    return { token, user: userWithoutPassword };
};
export const getUserProfile = async (userId) => {
    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: {
            id: true,
            email: true,
            fullName: true,
            role: true,
            location: true,
            avatarUrl: true,
            createdAt: true,
            fieldPlots: {
                select: {
                    id: true,
                    plotName: true,
                    soilType: true,
                },
            },
        },
    });
    if (!user) {
        throw new Error('Pengguna tidak ditemukan.');
    }
    return user;
};
export const updateUserProfile = async (userId, data) => {
    const updatedUser = await prisma.user.update({
        where: { id: userId },
        data,
        select: {
            id: true,
            email: true,
            fullName: true,
            role: true,
            location: true,
            avatarUrl: true,
            updatedAt: true,
        },
    });
    return updatedUser;
};
