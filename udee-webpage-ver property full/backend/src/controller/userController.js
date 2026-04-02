// src/controller/userController.js
import prisma from "../config/prisma.js"; 

/**
 * GET /api/users/my-listings
 * ดึงประกาศของผู้ใช้ปัจจุบันพร้อมสถิติสำหรับ User Dashboard
 * - แสดงประกาศทั้งหมดที่ผู้ใช้โพสต์
 * - คำนวณสถิติ: ทั้งหมด, ยอดวิวรวม, ยอด favorite รวม
 * - แสดงจำนวน favorite และ inquiry ของแต่ละประกาศ
 */
export const getMyListings = async (req, res) => {  // <-- เปลี่ยนเป็น camelCase
    try {
        const userId = req.user.id;

        // ดึงประกาศทั้งหมดของผู้ใช้ พร้อมจำนวน favorite และ inquiry
        const listings = await prisma.property.findMany({
            where: { ownerId: userId },
            include: {
                _count: {
                    select: {
                        favorites: true,   // จำนวนคนที่ชื่นชอบประกาศนี้
                        inquiries: true,   // จำนวนการสอบถามประกาศนี้
                    },
                },
            },
            orderBy: { createdAt: "desc" }, // ประกาศล่าสุดขึ้นก่อน
        });

        // คำนวณสถิติรวม
        const totalViews = listings.reduce((sum, p) => sum + p.views, 0);
        const totalFavorites = listings.reduce((sum, p) => sum + p._count.favorites, 0);

        res.json({
            summary: {
                totalListings: listings.length,  // จำนวนประกาศทั้งหมด
                totalViews,                       // ยอดวิวรวมทั้งหมด
                totalFavorites,                   // ยอด favorite รวมทั้งหมด
            },
            listings,  // รายละเอียดประกาศแต่ละอัน
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

/**
 * GET /api/user/notifications
 * ดึงการแจ้งเตือนของผู้ใช้ปัจจุบัน
 */
export const getNotifications = async (req, res) => {
    try {
        const userId = req.user.id;
        const notifications = await prisma.notification.findMany({
            where: { userId },
            orderBy: { createdAt: "desc" },
        });
        res.json(notifications);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

/**
 * PATCH /api/user/notifications/:id/read
 * อ่านแจ้งเตือน (mark as read)
 */
export const markNotificationRead = async (req, res) => {
    try {
        const { id } = req.params;
        const notification = await prisma.notification.update({
            where: { id: parseInt(id) },
            data: { read: true },
        });
        res.json(notification);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

/**
 * GET /api/user/profile
 * ดึงข้อมูลโปรไฟล์ผู้ใช้ปัจจุบัน
 */
export const getProfile = async (req, res) => {
    try {
        const userId = req.user.id;
        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                name: true,
                email: true,
                phone: true,
                avatar: true,
                role: true,
                createdAt: true,
                _count: { select: { properties: true } },
            },
        });
        if (!user) return res.status(404).json({ error: "User not found" });
        res.json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

/**
 * PATCH /api/user/profile
 * แก้ไขข้อมูลโปรไฟล์ (name, phone)
 */
export const updateProfile = async (req, res) => {
    try {
        const userId = req.user.id;
        const { name, phone } = req.body;
        const updated = await prisma.user.update({
            where: { id: userId },
            data: {
                ...(name && { name }),
                ...(phone && { phone }),
            },
            select: {
                id: true,
                name: true,
                email: true,
                phone: true,
                avatar: true,
                role: true,
            },
        });
        res.json({ message: "Profile updated", user: updated });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};