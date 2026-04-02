import { Router } from "express";
import { authenticate } from "../middleware/auth.js";
import {
    getMyListings,
    getNotifications,
    markNotificationRead,
    getProfile,
    updateProfile,
} from "../controller/userController.js";

const router = Router();

// Middleware: ต้องล็อกอินเท่านั้น
router.use(authenticate);

// User Dashboard Routes
router.get("/my-listings", getMyListings);                   // ประกาศของฉัน + สถิติ
router.get("/notifications", getNotifications);              // การแจ้งเตือน
router.patch("/notifications/:id/read", markNotificationRead); // อ่านแจ้งเตือน
router.get("/profile", getProfile);                          // ดูโปรไฟล์
router.patch("/profile", updateProfile);                     // แก้ไขโปรไฟล์

export default router;