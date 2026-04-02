// src/middleware/auth.js
import prisma from "../config/prisma.js";

/**
 * Authentication Middleware
 * จำลองระบบ Auth ชั่วคราว - รับ userId จาก header "x-user-id"
 * TODO: เปลี่ยนเป็น JWT verify เมื่อระบบ Auth พร้อม
 */

export const authenticate = async (req, res, next) => {
    try {
        // รับ userId จาก header (สำหรับทดสอบ)
        const userId = req.headers['x-user-id']; // <-- แก้ header → headers
        
        if (!userId) {
            return res.status(401).json({
                error: "Unauthorized: Missing user id in header x-user-id"
            });
        }

        // ค้นหาผู้ใช้ในฐานข้อมูล
        const user = await prisma.user.findUnique({
            where: { id: parseInt(userId) },
        });

        if (!user) {
            return res.status(401).json({
                error: "Unauthorized: User not found"
            });
        }

        // ตรวจสอบว่าบัญชีถูกแบนหรือไม่
        if (user.suspended) {
            return res.status(403).json({ // <-- แก้ 401 → 403
                error: "Forbidden: Account is suspended"
            });
        }

        // เก็บข้อมูล user ไว้ใน req สำหรับใช้ใน controller
        req.user = user;
        next();

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

/**
 * Admin Authorization Middleware
 * ตรวจสอบว่าผู้ใช้มีสิทธิ์ Admin หรือไม่
 */
export const isAdmin = (req, res, next) => {
    if (req.user.role !== 'ADMIN') {
        return res.status(403).json({
            error: "Forbidden: Admin access required"
        });
    }
    next();
};