import express from "express";
import { getProperties, getPropertyById, getNearbyProperties, getMarketTrends } from "../controllers/propertyController.js";

const router = express.Router();

/**
 * @swagger
 * /api/properties:
 *   get:
 *     summary: ค้นหา กรอง และเรียงลำดับรายการอสังหาริมทรัพย์
 *     tags: [Properties]
 *     parameters:
 *       - in: query
 *         name: search
 *         schema: { type: string }
 *         description: คำค้นหา (ชื่อ หรือ ที่อยู่)
 *       - in: query
 *         name: priceMin
 *         schema: { type: number }
 *       - in: query
 *         name: priceMax
 *         schema: { type: number }
 *       - in: query
 *         name: type
 *         schema: { type: string }
 *       - in: query
 *         name: sortBy
 *         schema: { type: string }
 *         description: price_asc, price_desc, rating_desc
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 10 }
 *     responses:
 *       200:
 *         description: สำเร็จ
 */
router.get("/", getProperties);

/**
 * @swagger
 * /api/properties/nearby:
 *   get:
 *     summary: ค้นหาอสังหาฯ ในรัศมีใกล้เคียง (Radius Search)
 *     tags: [Properties]
 *     parameters:
 *       - in: query
 *         name: lat
 *         required: true
 *         schema: { type: number }
 *         description: ละติจูดปัจจุบัน
 *       - in: query
 *         name: lng
 *         required: true
 *         schema: { type: number }
 *         description: ลองจิจูดปัจจุบัน
 *       - in: query
 *         name: radius
 *         schema: { type: number, default: 10 }
 *         description: รัศมีในการค้นหา (กิโลเมตร)
 *     responses:
 *       200:
 *         description: สำเร็จ
 *       400:
 *         description: ระบุพิกัดไม่ครบ
 */
router.get("/nearby", getNearbyProperties);

/**
 * @swagger
 * /api/properties/trends:
 *   get:
 *     summary: วิเคราะห์แนวโน้มตลาดและราคาเฉลี่ย
 *     tags: [Properties]
 *     responses:
 *       200:
 *         description: ข้อมูลสถิติแนวโน้มตลาด
 */
router.get("/trends", getMarketTrends);

/**
 * @swagger
 * /api/properties/{id}:
 *   get:
 *     summary: ดึงรายละเอียดอสังหาริมทรัพย์พร้อมข้อมูลผู้ขายและรีวิว
 *     tags: [Properties]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: สำเร็จ
 *       404:
 *         description: ค้นหาไม่พบ
 */
router.get("/:id", getPropertyById);

export default router;
