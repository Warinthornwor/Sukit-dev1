import { Router } from "express";
import { authenticate, isAdmin } from "../middleware/auth.js";
import {
    getStats,
    getDailyStats,
    getPendingProperties,
    getAllProperties,
    approveProperty,
    rejectProperty,
    getAllUsers,
    suspendUser,
} from "../controller/adminController.js";

const router = Router();

// Middleware: ต้องล็อกอินและเป็น Admin เท่านั้น
router.use(authenticate, isAdmin);

// Admin Dashboard Routes
router.get("/stats", getStats);                           // สถิติรวม
router.get("/stats/daily", getDailyStats);                 // สถิติรายวัน (7 วัน)
router.get("/properties", getAllProperties);               // ประกาศทั้งหมด
router.get("/properties/pending", getPendingProperties); // ประกาศรออนุมัติ
router.patch("/properties/:id/approve", approveProperty); // อนุมัติประกาศ
router.patch("/properties/:id/reject", rejectProperty);   // ปฏิเสธประกาศ

// User Management Routes  
router.get("/users", getAllUsers);                        // ดูผู้ใช้ทั้งหมด
router.patch("/users/:id/suspend", suspendUser);         // แบน/ปลดแบนผู้ใช้

export default router;