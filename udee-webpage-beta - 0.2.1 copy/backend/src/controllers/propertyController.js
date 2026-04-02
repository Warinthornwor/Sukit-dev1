import prisma from "../config/prisma.js";

// ==========================================
// API GET /api/properties (หน้า Listings และ Home)
// ==========================================
export const getProperties = async (req, res) => {
  try {
    // 1. รับค่าต่างๆ จาก Query String
    const {
      search,       // คำค้นหา (หาจาก title หรือ location)
      priceMin,     // ราคาขั้นต่ำ
      priceMax,     // ราคาขั้นสูง
      type,         // ประเภทอสังหาฯ (HOUSE, CONDO, ฯลฯ)
      sortBy,       // เรียงลำดับ (เช่น price_asc, price_desc, rating_desc)
      page = 1,     // หน้าปัจจุบัน (Pagination) Default = 1
      limit = 10,   // จำนวนรายการต่อหน้า Default = 10
    } = req.query;

    // 2. แปลงค่า page และ limit เป็นตัวเลข (สำหรับใช้ใน query)
    const pageNumber = parseInt(page);
    const limitNumber = parseInt(limit);

    // ------------------------------------------
    // ส่วนที่ 1: การสร้างเงื่อนไขตัวกรอง (Filtering & Searching)
    // ------------------------------------------
    let whereClause = {};

    // 1.1 เงื่อนไขการค้นหา (Search)
    // ใช้ OR เพื่อค้นหาในหลายๆ คอลัมน์พร้อมกัน
    if (search) {
      whereClause.OR = [
        { title: { contains: search } },      // ค้นหาในชื่อประกาศ
        { address: { contains: search } },    // ค้นหาในที่อยู่
        { city: { contains: search } },       // ค้นหาในชื่อเมือง
        { province: { contains: search } },   // ค้นหาในชื่อจังหวัด
      ];
    }

    // 1.2 ตัวกรองตามประเภทของอสังหาฯ (Type Filter)
    if (type) {
      whereClause.type = type;
    }

    // 1.3 ตัวกรองตามช่วงราคา (Price Filter)
    if (priceMin || priceMax) {
      whereClause.price = {};
      if (priceMin) whereClause.price.gte = parseFloat(priceMin); // gte = Greater Than or Equal (มากกว่าหรือเท่ากับ)
      if (priceMax) whereClause.price.lte = parseFloat(priceMax); // lte = Less Than or Equal (น้อยกว่าหรือเท่ากับ)
    }

    // ------------------------------------------
    // ส่วนที่ 2: การสร้างเงื่อนไขจัดเรียง (Sorting)
    // ------------------------------------------
    let orderByClause = {};

    // ตรวจสอบค่า sortBy แล้วจัดเรียงให้ตรงกับ Prisma
    switch (sortBy) {
      case "price_asc":
        orderByClause = { price: "asc" }; // ราคา: ถูกไปแพง
        break;
      case "price_desc":
        orderByClause = { price: "desc" }; // ราคา: แพงไปถูก
        break;
      case "rating_desc":
        // Prisma รองรับการเรียงลำดับตามความสัมพันธ์ (Relation Aggregation)
        // กรณีนี้เรียงตาม "จำนวนวิว/Rating" เราสามารถเรียงตามจำนวนคนที่รีวิวได้
        // หรือถ้าอยากจำลอง Rating ให้เรียงตามจำนวนวิว (views) ก่อน
        orderByClause = { reviews: { _count: "desc" } };
        // หมายเหตุ: การคำนวณ "ค่าเฉลี่ย" (Average) แล้วนำมาเรียงลำดับโดยตรงใน Prisma findMany
        // ยังไม่รองรับแบบซับซ้อนวิธีที่ง่ายที่สุดสำหรับโปรเจกต์คือเรียงตามจำนวนรีวิวที่เยอะที่สุดครับ
        break;
      default:
        // ค่าเริ่มต้น: เรียงตามวันที่สร้างล่าสุด
        orderByClause = { createdAt: "desc" };
    }

    // ------------------------------------------
    // ส่วนที่ 3: กระบวนการดึงข้อมูลและแบ่งหน้า (Pagination)
    // ------------------------------------------

    // นับจำนวนหาประกาศทั้งหมดที่ตรงกับเงื่อนไข เพื่อใช้คำนวณจำนวนหน้า
    const totalProperties = await prisma.property.count({
      where: whereClause,
    });

    // ดึงข้อมูลจริงจากฐานข้อมูล พร้อมข้อจำกัดตามที่ตั้งไว้
    const properties = await prisma.property.findMany({
      where: whereClause,       // ใส่เงื่อนไข Search และ Filter
      orderBy: orderByClause,   // ใส่เงื่อนไขการเรียงลำดับ (Sorting)
      skip: (pageNumber - 1) * limitNumber,  // Pagination: ข้ามไปกี่รายการ (เช่น หน้า 2 คือข้าม 10 รายการแรก)
      take: limitNumber,                     // Pagination: ดึงมาสูงสุดกี่รายการ
      include: {
        // ดึงข้อมูลรีวิวมาเพื่อนับจำนวนและคำนวณโชว์ในหน้าแยก
        _count: {
          select: { reviews: true },
        },
      },
    });

    // สร้างข้อมูลตอบกลับให้ครบถ้วนทั้งตัว Data และ Meta สำหรับ Pagination
    return res.status(200).json({
      success: true,
      count: properties.length,
      total: totalProperties,
      totalPages: Math.ceil(totalProperties / limitNumber),
      currentPage: pageNumber,
      data: properties,
    });

  } catch (error) {
    console.error("Error fetching properties:", error);
    return res.status(500).json({ success: false, message: "Server Error", error: error.message });
  }
};


// ==========================================
// API GET /api/properties/:id (ดึงรายละเอียดประกาศแบบเต็ม)
// ==========================================
export const getPropertyById = async (req, res) => {
  try {
    const { id } = req.params;

    // ใช้ findUnique เพื่อดึงข้อมูลที่มีไอดี (id) ตรงกับที่ส่งมา
    const property = await prisma.property.findUnique({
      where: { id: parseInt(id) },
      // ดึงข้อมูลความสัมพันธ์ (Relations) ที่เชื่อมโยงอสังหานั้นๆ มาด้วย
      include: {
        owner: {
          select: { id: true, name: true, email: true, phone: true, avatar: true }, // ดึงแค่ข้อมูลคนขายที่จำเป็น
        },
        reviews: {
          include: {
            user: { select: { name: true, avatar: true } }, // แสดงคนคอมเมนต์รีวิวด้วย
          },
          orderBy: { createdAt: "desc" }, // เรียงรีวิวล่าสุดขึ้นก่อน
        },
      },
    });

    if (!property) {
      return res.status(404).json({ success: false, message: "Property not found" });
    }

    // Optional: ถ้าจะจำลองการนับยอดวิว เมื่อเผลอเข้ามาดูหน้านี้
    // await prisma.property.update({
    //   where: { id: parseInt(id) },
    //   data: { views: { increment: 1 } },
    // });

    return res.status(200).json({ success: true, data: property });

  } catch (error) {
    console.error("Error fetching property details:", error);
    return res.status(500).json({ success: false, message: "Server Error", error: error.message });
  }
};


// ==========================================
// API GET /api/properties/nearby (รัศมีใกล้เคียง)
// ==========================================
export const getNearbyProperties = async (req, res) => {
  try {
    const { lat, lng, radius = 10 } = req.query; // รัศมีค่า Default ที่ 10 กิโลเมตร

    if (!lat || !lng) {
      return res.status(400).json({ success: false, message: "กรุณาระบุพิกัด lat และ lng" });
    }

    const latitude = parseFloat(lat);
    const longitude = parseFloat(lng);
    const radiusKm = parseFloat(radius);

    // ใช้สูตร Haversine สำหรับคำนวณระยะทางบนพื้นผิวโลก (โลกกลม)
    // 6371 คือ รัศมีของโลกในหน่วยกิโลเมตร
    // Prisma ไม่รองรับ Geospatial สำหรับ MySQL ในฟังก์ชันปกติ เราจึงต้องใช้ prisma.$queryRaw
    const nearbyProperties = await prisma.$queryRaw`
      SELECT id, title, price, type, address, city, province, 
             latitude, longitude, images,
             ( 6371 * acos( cos( radians(${latitude}) ) 
             * cos( radians( latitude ) ) 
             * cos( radians( longitude ) - radians(${longitude}) ) 
             + sin( radians(${latitude}) ) 
             * sin( radians( latitude ) ) ) ) AS distance 
      FROM Property
      HAVING distance < ${radiusKm}
      ORDER BY distance ASC
      LIMIT 20;
    `;

    return res.status(200).json({ success: true, data: nearbyProperties });

  } catch (error) {
    console.error("Error fetching nearby properties:", error);
    return res.status(500).json({ success: false, message: "Server Error", error: error.message });
  }
};


// ==========================================
// API GET /api/properties/trends (วิเคราะห์ข้อมูลตลาด)
// ==========================================
export const getMarketTrends = async (req, res) => {
  try {
    // 1. วิเคราะห์ราคาเฉลี่ยและจำนวนอสังหาฯ แยกตาม "ประเภท" (Type)
    const trendsByType = await prisma.property.groupBy({
      by: ['type'],
      _avg: {
        price: true,
      },
      _count: {
        id: true,
      },
      orderBy: {
        _count: { id: 'desc' }
      }
    });

    // 2. วิเคราะห์ราคาเฉลี่ยและจำนวนอสังหาฯ แยกตาม "จังหวัด" (Province)
    const trendsByProvince = await prisma.property.groupBy({
      by: ['province'],
      _avg: {
        price: true,
      },
      _count: {
        id: true,
      },
      orderBy: {
        _count: { id: 'desc' }
      }
    });

    return res.status(200).json({ 
      success: true, 
      data: {
        typeAnalysis: trendsByType,
        provinceAnalysis: trendsByProvince
      }
    });

  } catch (error) {
    console.error("Error fetching market trends:", error);
    return res.status(500).json({ success: false, message: "Server Error", error: error.message });
  }
};

