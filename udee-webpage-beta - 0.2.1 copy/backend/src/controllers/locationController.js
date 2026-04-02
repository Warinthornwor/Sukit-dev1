import prisma from "../config/prisma.js";

// ==========================================
// ข้อมูลจำลอง (Mock Data) สำหรับการนำไปเทสต์อาจารย์
// ==========================================
const MOCK_PROVINCES = [
  { id: 1, name: "Bangkok" },
  { id: 2, name: "Chiang Mai" },
  { id: 3, name: "Phuket" },
];

const MOCK_DISTRICTS = {
  1: ["Phaya Thai", "Chatuchak", "Sukhumvit", "Sathorn"],
  2: ["Mueang", "Hang Dong", "Mae Rim"],
  3: ["Mueang", "Thalang", "Kathu"],
};

const MOCK_TRANSPORT = [
  { id: 1, name: "BTS Siam", type: "BTS", lat: 13.7456, lng: 100.5341 },
  { id: 2, name: "MRT Sukhumvit", type: "MRT", lat: 13.7367, lng: 100.5611 },
  { id: 3, name: "BTS Asok", type: "BTS", lat: 13.7369, lng: 100.5604 },
];

const MOCK_GEOCODE_DB = [
  { address: "Siam Paragon", lat: 13.7462, lng: 100.5348 },
  { address: "Central World", lat: 13.7466, lng: 100.5393 },
  { address: "Asok", lat: 13.7367, lng: 100.5611 },
];

// Helper: ฟังชันก์คำนวณหาระยะทาง (กิโลเมตร) ด้วย Haversine Formula
const calculateHaversine = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // รัศมีโลกเป็นกิโลเมตร
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; // ระยะทาง
};

// ==========================================
// 1. GET /api/locations/search - ค้นหาสถานที่
// ==========================================
export const searchLocations = (req, res) => {
  const { q } = req.query;
  if (!q) return res.status(200).json({ success: true, data: MOCK_GEOCODE_DB });

  // ค้นหาแบบง่ายๆ ด้วยชือ address
  const results = MOCK_GEOCODE_DB.filter(loc => loc.address.toLowerCase().includes(q.toLowerCase()));
  return res.status(200).json({ success: true, data: results });
};

// ==========================================
// 2. GET /api/locations/nearby - หาทรัพย์สินใกล้ฉัน (เหมือน API เดิมของ Property แต่ย้ายมาหมวดนี้)
// ==========================================
export const getNearbyProperties = async (req, res) => {
  try {
    const { lat, lng, radius = 5 } = req.query;
    if (!lat || !lng) return res.status(400).json({ success: false, message: "Missing lat/lng" });

    const latitude = parseFloat(lat);
    const longitude = parseFloat(lng);
    const radiusKm = parseFloat(radius);

    const nearbyProperties = await prisma.$queryRaw`
      SELECT id, title, price, address, city, latitude, longitude,
             ( 6371 * acos( cos( radians(${latitude}) ) * cos( radians( latitude ) ) 
             * cos( radians( longitude ) - radians(${longitude}) ) 
             + sin( radians(${latitude}) ) * sin( radians( latitude ) ) ) ) AS distance 
      FROM Property
      HAVING distance < ${radiusKm}
      ORDER BY distance ASC LIMIT 20;
    `;

    // ถ้าดึงแล้วฐานข้อมูลยังว่างเปล่า (ไม่มีข้อมูล) เราจะพ่น Mock Data ออกไปโชว์อาจารย์
    if (nearbyProperties.length === 0) {
      const mockNearbyProperties = [
        {
          id: 901,
          title: "The Sky Condo ใกล้สถานีสายสีเขียว (ข้อมูลจำลอง)",
          price: 3500000,
          address: "ซอยพหลโยธิน 2",
          city: "Bangkok",
          latitude: 13.7749,
          longitude: 100.5401,
          distance: 1.25 // กิโลเมตร
        },
        {
          id: 902,
          title: "ทาวน์โฮมทำเลทอง วิวสวย (ข้อมูลจำลอง)",
          price: 5200000,
          address: "ถนนสุขุมวิท 71",
          city: "Bangkok",
          latitude: 13.7291,
          longitude: 100.5960,
          distance: 2.80 // กิโลเมตร
        }
      ];
      // คืนค่าแบบ Mock
      return res.status(200).json({ success: true, is_mock_data: true, data: mockNearbyProperties });
    }

    // ถ้ามีข้อมูลจริง คืนค่าตารางข้อมูลจริง
    return res.status(200).json({ success: true, is_mock_data: false, data: nearbyProperties });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

// ==========================================
// 3. GET /api/locations/distance - คำนวณระยะทางระหว่างจุด
// ==========================================
export const calculateDistance = (req, res) => {
  const { lat1, lng1, lat2, lng2 } = req.query;
  if (!lat1 || !lng1 || !lat2 || !lng2) {
    return res.status(400).json({ success: false, message: "กรุณาระบุพิกัดทั้ง 2 จุด" });
  }

  // เรียกใช้ Helper function ที่เขียนไว้ด้านบน
  const distanceKm = calculateHaversine(parseFloat(lat1), parseFloat(lng1), parseFloat(lat2), parseFloat(lng2));

  return res.status(200).json({
    success: true,
    distance_km: distanceKm.toFixed(2),
    message: `ระยะห่างประมาณ ${distanceKm.toFixed(2)} กิโลเมตร`
  });
};

// ==========================================
// 4. GET /api/locations/areas - ข้อมูลพื้นที่บริเวณใกล้เคียง (ทำ Mock Data ส่งกลับ)
// ==========================================
export const getNearbyAreas = (req, res) => {
  // จำลองว่าเมื่อรับพิกัดมา จะคืนค่าเป็นพื้นที่โดยรอบที่ฮิตๆ
  const mockAreas = [
    { name: "Siam Square", type: "Shopping" },
    { name: "Lumphini Park", type: "Park" },
    { name: "Silom", type: "Business District" }
  ];
  return res.status(200).json({ success: true, data: mockAreas });
};

// ==========================================
// 5. GET /api/locations/transport - ข้อมูลการเดินทาง (MRT/BTS/ถนน) ใกล้เคียง
// ==========================================
export const getTransportOptions = (req, res) => {
  const { lat, lng } = req.query;
  if (!lat || !lng) return res.status(200).json({ success: true, data: MOCK_TRANSPORT });

  // เรียงลำดับสถานีรถไฟฟ้าที่ใกล้พิกัดที่ระบุมากที่สุด
  let sortedTransports = [...MOCK_TRANSPORT].map(station => {
    const dist = calculateHaversine(parseFloat(lat), parseFloat(lng), station.lat, station.lng);
    return { ...station, distanceKm: dist.toFixed(2) };
  });

  sortedTransports.sort((a, b) => a.distanceKm - b.distanceKm);

  return res.status(200).json({ success: true, data: sortedTransports });
};

// ==========================================
// 6. GET /api/locations/geocode - แปลง address เป็นพิกัด
// ==========================================
export const geocodeAddress = (req, res) => {
  const { address } = req.query;
  if (!address) return res.status(400).json({ success: false, message: "Missing address query string" });

  const result = MOCK_GEOCODE_DB.find(loc => loc.address.toLowerCase().includes(address.toLowerCase()));

  if (result) {
    return res.status(200).json({ success: true, data: result });
  } else {
    return res.status(404).json({ success: false, message: "Geocode API จำลอง: ไม่พบข้อมูลที่อยู่นี้" });
  }
};

// ==========================================
// 7. GET /api/locations/reverse-geocode - แปลงพิกัดเป็นที่อยู่
// ==========================================
export const reverseGeocode = (req, res) => {
  const { lat, lng } = req.query;
  if (!lat || !lng) return res.status(400).json({ success: false, message: "Missing lat/lng" });

  // ค้นหาสถานที่ที่ใกล้พิกัดนี้มากที่สุด (ในฐานข้อมูล Mock)
  let closest = null;
  let minDistance = Infinity;

  MOCK_GEOCODE_DB.forEach(loc => {
    const dist = calculateHaversine(parseFloat(lat), parseFloat(lng), loc.lat, loc.lng);
    if (dist < minDistance) {
      minDistance = dist;
      closest = loc;
    }
  });

  if (minDistance < 5) { // ห่างไม่เกิน 5 กิโลเมตร
    return res.status(200).json({ success: true, data: { address: closest.address, distanceKm: minDistance.toFixed(2) } });
  } else {
    return res.status(200).json({ success: true, data: { address: "Unknown Location (นอกพื้นที่ข้อมูลทดสอบ)" } });
  }
};

// ==========================================
// 8. GET /api/locations/provinces - รายชื่อจังหวัด
// ==========================================
export const getProvinces = (req, res) => {
  return res.status(200).json({ success: true, data: MOCK_PROVINCES });
};

// ==========================================
// 9. GET /api/locations/districts/:provinceId - อำเภอในจังหวัด
// ==========================================
export const getDistricts = (req, res) => {
  const { provinceId } = req.params;
  const districts = MOCK_DISTRICTS[provinceId] || []; // ดึงข้อมูลอำเภอ หรือคืนอาเรย์เปล่าถ้าไม่เจอ

  return res.status(200).json({ success: true, data: districts });
};
