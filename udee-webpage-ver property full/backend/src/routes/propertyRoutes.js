// นำเข้า Router จาก Express เพื่อใช้สร้างกลุ่มเส้นทาง (routes)
import { Router } from "express";
// นำเข้าฟังก์ชัน controller ที่ใช้จัดการคำขอเกี่ยวกับประกาศอสังหา
import {
	createProperty,
	createInquiry,
	deleteProperty,
	getAllProperties,
	getPropertyById,
	getPropertyStats,
	getSimilarProperties,
	toggleFavorite,
	updateProperty,
	updatePropertyStatus,
} from "../controller/propertyController.js";
// นำเข้า middleware สำหรับตรวจสอบการยืนยันตัวตนผู้ใช้
import { authenticate } from "../middleware/auth.js";
// นำเข้า middleware สำหรับอัปโหลดไฟล์รูปภาพ
import upload from "../middleware/upload.js";

// สร้างอินสแตนซ์ router ใหม่
const router = Router();

// กำหนดเส้นทาง POST / สำหรับสร้างประกาศ โดยต้องผ่านการยืนยันตัวตนและรองรับการอัปโหลดรูปสูงสุด 10 รูป
router.post("/", authenticate, upload.array("images", 10), createProperty);

// กำหนดเส้นทาง PATCH /:id สำหรับแก้ไขประกาศ โดยต้องผ่านการยืนยันตัวตนและรองรับการอัปโหลดรูปเพิ่มสูงสุด 10 รูป
router.patch("/:id", authenticate, upload.array("images", 10), updateProperty);

// กำหนดเส้นทาง DELETE /:id สำหรับลบประกาศ โดยต้องผ่านการยืนยันตัวตน
router.delete("/:id", authenticate, deleteProperty);

router.get("/", getAllProperties);
router.get("/stats", getPropertyStats);
router.get("/:id", getPropertyById);
router.get("/:id/similar", getSimilarProperties);
router.post("/:id/favorite", authenticate, toggleFavorite);
router.post("/:id/inquiries", authenticate, createInquiry);
router.patch("/:id/status", authenticate, updatePropertyStatus);

export default router;