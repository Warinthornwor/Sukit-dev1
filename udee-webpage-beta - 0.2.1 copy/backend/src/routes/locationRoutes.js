import express from "express";
import { 
  searchLocations, 
  getNearbyProperties, 
  calculateDistance, 
  getNearbyAreas, 
  getTransportOptions, 
  geocodeAddress, 
  reverseGeocode, 
  getProvinces, 
  getDistricts 
} from "../controllers/locationController.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Locations
 *   description: การจัดการข้อมูลพิกัด แผนที่ และสถานที่ต่างๆ
 */

/**
 * @swagger
 * /api/locations/search:
 *   get:
 *     summary: ค้นหาสถานที่เบื้องต้น (Mock Autocomplete)
 *     tags: [Locations]
 *     parameters:
 *       - in: query
 *         name: q
 *         schema: { type: string }
 *         description: คำค้นหาสถานที่
 *     responses:
 *       200:
 *         description: สถานที่ที่ค้นพบ
 */
router.get("/search", searchLocations);

/**
 * @swagger
 * /api/locations/nearby:
 *   get:
 *     summary: หาทรัพย์สินหรือสถานที่ใกล้ฉัน
 *     tags: [Locations]
 *     parameters:
 *       - in: query
 *         name: lat
 *         required: true
 *         schema: { type: number }
 *       - in: query
 *         name: lng
 *         required: true
 *         schema: { type: number }
 *       - in: query
 *         name: radius
 *         schema: { type: number, default: 5 }
 *         description: รัศมีกิโลเมตร
 *     responses:
 *       200:
 *         description: อสังหาที่ใกล้เคียงที่สุด
 */
router.get("/nearby", getNearbyProperties);

/**
 * @swagger
 * /api/locations/distance:
 *   get:
 *     summary: คำนวณระยะทางระหว่างพิกัด 2 จุด
 *     tags: [Locations]
 *     parameters:
 *       - in: query
 *         name: lat1
 *         required: true
 *         schema: { type: number }
 *       - in: query
 *         name: lng1
 *         required: true
 *         schema: { type: number }
 *       - in: query
 *         name: lat2
 *         required: true
 *         schema: { type: number }
 *       - in: query
 *         name: lng2
 *         required: true
 *         schema: { type: number }
 *     responses:
 *       200:
 *         description: ระยะทางเป็นกิโลเมตร
 */
router.get("/distance", calculateDistance);

/**
 * @swagger
 * /api/locations/areas:
 *   get:
 *     summary: ข้อมูลพื้นที่บริเวณใกล้เคียงแบบเจาะจง
 *     tags: [Locations]
 *     responses:
 *       200:
 *         description: ข้อมูลเขตพื้นที่/ย่าน
 */
router.get("/areas", getNearbyAreas);

/**
 * @swagger
 * /api/locations/transport:
 *   get:
 *     summary: ข้อมูลระบบขนส่งระยะใกล้ (BTS/MRT) สำคัญ
 *     tags: [Locations]
 *     parameters:
 *       - in: query
 *         name: lat
 *         schema: { type: number }
 *       - in: query
 *         name: lng
 *         schema: { type: number }
 *     responses:
 *       200:
 *         description: ระยะห่างและรายชื่อระบบขนส่ง
 */
router.get("/transport", getTransportOptions);

/**
 * @swagger
 * /api/locations/geocode:
 *   get:
 *     summary: แปลงที่อยู่ Address เป็นพิกัด Lat/Lng
 *     tags: [Locations]
 *     parameters:
 *       - in: query
 *         name: address
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: พิกัดละติจูดลองจิจูด
 */
router.get("/geocode", geocodeAddress);

/**
 * @swagger
 * /api/locations/reverse-geocode:
 *   get:
 *     summary: แปลงละติจูดลองจิจูด ให้กลายเป็นชื่อสถานที่/ที่อยู่
 *     tags: [Locations]
 *     parameters:
 *       - in: query
 *         name: lat
 *         required: true
 *         schema: { type: number }
 *       - in: query
 *         name: lng
 *         required: true
 *         schema: { type: number }
 *     responses:
 *       200:
 *         description: ชื่อสถานที่ที่ใกล้เคียงที่สุด
 */
router.get("/reverse-geocode", reverseGeocode);

/**
 * @swagger
 * /api/locations/provinces:
 *   get:
 *     summary: รายชื่อจังหวัดทั้งหมดในประเทศไทย
 *     tags: [Locations]
 *     responses:
 *       200:
 *         description: อาเรย์รายชื่อจังหวัด
 */
router.get("/provinces", getProvinces);

/**
 * @swagger
 * /api/locations/districts/{provinceId}:
 *   get:
 *     summary: รายชื่ออำเภอภายในจังหวัดที่เลือกระบุ
 *     tags: [Locations]
 *     parameters:
 *       - in: path
 *         name: provinceId
 *         required: true
 *         schema: { type: integer }
 *         description: ไอดีจังหวัด (เช่น 1 = กทม)
 *     responses:
 *       200:
 *         description: รายชื่ออำเภอ
 */
router.get("/districts/:provinceId", getDistricts);

export default router;
