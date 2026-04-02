// นำเข้าไลบรารี swagger-jsdoc เพื่อสร้าง OpenAPI spec จากอ็อบเจ็กต์กำหนดค่า
import swaggerJSDoc from "swagger-jsdoc";

// สร้างอ็อบเจ็กต์ options สำหรับส่งให้ swaggerJSDoc
const options = {
  // ส่วนกำหนดรายละเอียดเอกสาร OpenAPI
  definition: {
    // ระบุเวอร์ชันมาตรฐาน OpenAPI ที่ใช้งาน
    openapi: "3.0.3",
    // ข้อมูลเมตาพื้นฐานของเอกสาร API
    info: {
      // ชื่อเอกสาร API
      title: "Udee Backend API",
      // เวอร์ชันของเอกสาร
      version: "1.0.0",
      // คำอธิบายโดยรวมของโมดูลที่เอกสารนี้ครอบคลุม
      description: "API documentation for the Property module.",
    // ปิดส่วน info
    },
    // รายการเซิร์ฟเวอร์ที่จะแสดงใน Swagger UI
    servers: [
      // เซิร์ฟเวอร์ตัวอย่างสำหรับพัฒนาในเครื่อง
      {
        // URL ของ backend ในเครื่อง
        url: "http://localhost:3000",
        // คำอธิบายเซิร์ฟเวอร์
        description: "Local development server",
      // ปิดอ็อบเจ็กต์เซิร์ฟเวอร์
      },
    // ปิดรายการ servers
    ],
    // กำหนดแท็กเพื่อจัดกลุ่ม endpoint
    tags: [
      // แท็กสำหรับกลุ่ม endpoint ด้านประกาศอสังหา
      {
        // ชื่อแท็ก
        name: "Properties",
        // คำอธิบายแท็ก
        description: "Property listing management",
      // ปิดอ็อบเจ็กต์แท็ก
      },
    // ปิดรายการ tags
    ],
    // คอมโพเนนต์ที่ใช้ซ้ำได้ เช่น security และ schema ต่าง ๆ
    components: {
      // กำหนดรูปแบบการยืนยันตัวตน
      securitySchemes: {
        // ตั้งชื่อ security scheme ว่า UserIdHeader
        UserIdHeader: {
          // ใช้รูปแบบ apiKey
          type: "apiKey",
          // ค่า apiKey ถูกส่งผ่าน header
          in: "header",
          // ชื่อ header ที่ต้องส่งเข้ามา
          name: "x-user-id",
          // อธิบายว่าเป็น header ชั่วคราวที่ middleware ปัจจุบันใช้
          description: "Temporary authentication header used by the current middleware.",
        // ปิด security scheme UserIdHeader
        },
      // ปิดส่วน securitySchemes
      },
      // กำหนด schema ของข้อมูล request/response
      schemas: {
        // schema สำหรับรูปแบบ error มาตรฐาน
        ErrorResponse: {
          // ชนิดข้อมูลเป็น object
          type: "object",
          // รายการฟิลด์ใน object error
          properties: {
            // ข้อความสรุปข้อผิดพลาด
            message: { type: "string", example: "Not found" },
            // รายละเอียดข้อผิดพลาดเพิ่มเติม
            error: { type: "string", example: "Internal server error" },
          // ปิด properties ของ ErrorResponse
          },
        // ปิด schema ErrorResponse
        },
        // schema ข้อมูลประกาศอสังหา
        Property: {
          // ชนิดข้อมูลเป็น object
          type: "object",
          // รายการฟิลด์ของประกาศ
          properties: {
            // รหัสประกาศ
            id: { type: "integer", example: 1 },
            // ชื่อประกาศ
            title: { type: "string", example: "Modern Condo near BTS" },
            // รายละเอียดประกาศ
            description: { type: "string", example: "2-bedroom condo with city view." },
            // ราคาทรัพย์
            price: { type: "number", example: 3500000 },
            // ประเภททรัพย์
            type: {
              // ประเภทข้อมูลเป็นข้อความ
              type: "string",
              // ค่าที่อนุญาต
              enum: ["HOUSE", "CONDO", "APARTMENT", "TOWNHOUSE", "LAND", "COMMERCIAL"],
              // ค่า example
              example: "CONDO",
            // ปิดฟิลด์ type
            },
            // สถานะประกาศ
            status: {
              // ประเภทข้อมูลเป็นข้อความ
              type: "string",
              // ค่าที่อนุญาต
              enum: ["AVAILABLE", "SOLD", "RENTED", "PENDING"],
              // ค่า example
              example: "PENDING",
            // ปิดฟิลด์ status
            },
            // จำนวนห้องนอน (อนุญาต null)
            bedrooms: { type: "integer", nullable: true, example: 2 },
            // จำนวนห้องน้ำ (อนุญาต null)
            bathrooms: { type: "integer", nullable: true, example: 2 },
            // พื้นที่ใช้สอย (อนุญาต null)
            area: { type: "number", nullable: true, example: 58.5 },
            // ที่อยู่
            address: { type: "string", example: "123 ถนนสุขุมวิท" },
            // เมือง
            city: { type: "string", example: "Bangkok" },
            // จังหวัด
            province: { type: "string", example: "Bangkok" },
            // ละติจูด (อนุญาต null)
            latitude: { type: "number", nullable: true, example: 13.7563 },
            // ลองจิจูด (อนุญาต null)
            longitude: { type: "number", nullable: true, example: 100.5018 },
            // รูปภาพที่เก็บเป็น JSON string
            images: {
              // ประเภทข้อมูลเป็นข้อความ
              type: "string",
              // คำอธิบายรูปแบบค่า
              description: "JSON string array of image URLs",
              // ตัวอย่างข้อมูลรูปภาพหลายรายการ
              example: "[\"/uploads/1711111111111-123456789.jpg\",\"/uploads/1711111111111-987654321.png\"]",
            // ปิดฟิลด์ images
            },
            // ระบุว่าเป็นประกาศเด่นหรือไม่
            featured: { type: "boolean", example: false },
            // จำนวนครั้งที่มีการเข้าชม
            views: { type: "integer", example: 0 },
            // รหัสผู้เป็นเจ้าของประกาศ
            ownerId: { type: "integer", example: 3 },
            // วันที่สร้างข้อมูล
            createdAt: { type: "string", format: "date-time" },
            // วันที่อัปเดตล่าสุด
            updatedAt: { type: "string", format: "date-time" },
          // ปิด properties ของ Property
          },
        // ปิด schema Property
        },
        // schema ของ body สำหรับสร้างประกาศใหม่
        CreatePropertyBody: {
          // ชนิดข้อมูลเป็น object
          type: "object",
          // รายการฟิลด์ที่จำเป็นต้องส่ง
          required: ["title", "description", "price", "type", "address", "city", "province"],
          // รายการฟิลด์ที่รองรับ
          properties: {
            // ชื่อประกาศ
            title: { type: "string", example: "Luxury House with Garden" },
            // รายละเอียดประกาศ
            description: { type: "string", example: "Spacious house in quiet neighborhood." },
            // ราคาในรูปแบบ string (รองรับ multipart/form-data)
            price: { type: "string", example: "8900000" },
            // ประเภททรัพย์
            type: {
              // ประเภทข้อมูลเป็นข้อความ
              type: "string",
              // ค่าที่อนุญาต
              enum: ["HOUSE", "CONDO", "APARTMENT", "TOWNHOUSE", "LAND", "COMMERCIAL"],
              // ค่า example
              example: "HOUSE",
            // ปิดฟิลด์ type
            },
            // จำนวนห้องนอนในรูปแบบ string
            bedrooms: { type: "string", example: "4" },
            // จำนวนห้องน้ำในรูปแบบ string
            bathrooms: { type: "string", example: "3" },
            // พื้นที่ในรูปแบบ string
            area: { type: "string", example: "245.5" },
            // ที่อยู่
            address: { type: "string", example: "88 Rama 9 Road" },
            // เมือง
            city: { type: "string", example: "Bangkok" },
            // จังหวัด
            province: { type: "string", example: "Bangkok" },
            // ละติจูดในรูปแบบ string
            latitude: { type: "string", example: "13.7563" },
            // ลองจิจูดในรูปแบบ string
            longitude: { type: "string", example: "100.5018" },
            // ค่า featured ในรูปแบบ string
            featured: { type: "string", example: "false" },
          // ปิด properties ของ CreatePropertyBody
          },
        // ปิด schema CreatePropertyBody
        },
        // schema ของ body สำหรับอัปเดตประกาศ
        UpdatePropertyBody: {
          // ชนิดข้อมูลเป็น object
          type: "object",
          // ฟิลด์ที่ส่งมาเป็นแบบเลือกส่งบางฟิลด์ได้
          properties: {
            // ชื่อประกาศใหม่
            title: { type: "string", example: "Updated title" },
            // รายละเอียดประกาศใหม่
            description: { type: "string", example: "Updated property details" },
            // ราคาใหม่
            price: { type: "number", example: 4200000 },
            // สถานะประกาศใหม่
            status: {
              // ประเภทข้อมูลเป็นข้อความ
              type: "string",
              // ค่าที่อนุญาต
              enum: ["AVAILABLE", "SOLD", "RENTED", "PENDING"],
              // ค่า example
              example: "AVAILABLE",
            // ปิดฟิลด์ status
            },
            // จำนวนห้องนอนใหม่
            bedrooms: { type: "integer", example: 3 },
            // จำนวนห้องน้ำใหม่
            bathrooms: { type: "integer", example: 2 },
            // พื้นที่ใหม่
            area: { type: "number", example: 87.2 },
            // ที่อยู่ใหม่
            address: { type: "string", example: "Updated address" },
            // เมืองใหม่
            city: { type: "string", example: "Chiang Mai" },
            // จังหวัดใหม่
            province: { type: "string", example: "Chiang Mai" },
            // ละติจูดใหม่
            latitude: { type: "number", example: 18.7883 },
            // ลองจิจูดใหม่
            longitude: { type: "number", example: 98.9853 },
          // ปิด properties ของ UpdatePropertyBody
          },
        // ปิด schema UpdatePropertyBody
        },
        // schema สำหรับ body การอัปเดตสถานะประกาศ
        UpdatePropertyStatusBody: {
          type: "object",
          required: ["status"],
          properties: {
            status: {
              type: "string",
              enum: ["AVAILABLE", "SOLD", "RENTED", "PENDING"],
              example: "SOLD",
            },
          },
        },
        // schema สำหรับผลลัพธ์การอัปเดตสถานะ
        PropertyStatusResponse: {
          type: "object",
          properties: {
            id: { type: "integer", example: 12 },
            status: {
              type: "string",
              enum: ["AVAILABLE", "SOLD", "RENTED", "PENDING"],
              example: "SOLD",
            },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        // schema สำหรับสถิติประกาศอสังหา
        PropertyStats: {
          type: "object",
          properties: {
            total: { type: "integer", example: 24 },
            byType: {
              type: "object",
              additionalProperties: { type: "integer" },
              example: {
                HOUSE: 4,
                CONDO: 10,
                APARTMENT: 3,
                TOWNHOUSE: 2,
                LAND: 1,
                COMMERCIAL: 4,
              },
            },
            byStatus: {
              type: "object",
              additionalProperties: { type: "integer" },
              example: {
                AVAILABLE: 18,
                PENDING: 3,
                SOLD: 2,
                RENTED: 1,
              },
            },
          },
        },
      // ปิดส่วน schemas
      },
    // ปิดส่วน components
    },
    // ส่วนกำหนด endpoint ทั้งหมด
    paths: {
      // endpoint สำหรับรายการประกาศทั้งหมด
      "/api/properties": {
        // เมทอด GET สำหรับดึงประกาศทั้งหมด
        get: {
          // จัดกลุ่มในแท็ก Properties
          tags: ["Properties"],
          // สรุปหน้าที่ของ endpoint
          summary: "Get all properties",
          // รูปแบบ response ที่เป็นไปได้
          responses: {
            // กรณีสำเร็จ
            200: {
              // คำอธิบาย response 200
              description: "List of properties",
              // รูปแบบเนื้อหาที่ตอบกลับ
              content: {
                // ชนิดข้อมูล JSON
                "application/json": {
                  // schema ของข้อมูลที่ตอบ
                  schema: {
                    // ตอบกลับเป็น array
                    type: "array",
                    // แต่ละรายการเป็น Property schema
                    items: { $ref: "#/components/schemas/Property" },
                  // ปิด schema response 200
                  },
                // ปิด content type application/json
                },
              // ปิด content response 200
              },
            // ปิด response 200
            },
            // กรณีเซิร์ฟเวอร์มีปัญหา
            500: {
              // คำอธิบาย response 500
              description: "Server error",
              // รูปแบบเนื้อหาที่ตอบกลับ
              content: {
                // ชนิดข้อมูล JSON
                "application/json": {
                  // อ้างอิง ErrorResponse schema
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                // ปิด content type application/json
                },
              // ปิด content response 500
              },
            // ปิด response 500
            },
          // ปิด responses ของ GET /api/properties
          },
        // ปิดเมทอด GET
        },
        // เมทอด POST สำหรับสร้างประกาศใหม่
        post: {
          // จัดกลุ่มในแท็ก Properties
          tags: ["Properties"],
          // สรุปหน้าที่ของ endpoint
          summary: "Create a property",
          // คำอธิบายเพิ่มเติมของ endpoint
          description: "Requires x-user-id header. Supports uploading multiple images via multipart/form-data.",
          // กำหนดว่าต้องส่ง UserIdHeader เพื่อเข้าถึง endpoint
          security: [{ UserIdHeader: [] }],
          // กำหนดรูปแบบ request body
          requestBody: {
            // บังคับว่าต้องมี body
            required: true,
            // รูปแบบ content ที่รองรับ
            content: {
              // รองรับ multipart/form-data
              "multipart/form-data": {
                // schema ของข้อมูลที่รับเข้า
                schema: {
                  // รวม schema หลายส่วนเข้าด้วยกัน
                  allOf: [
                    // ส่วนข้อมูลหลักของการสร้างประกาศ
                    { $ref: "#/components/schemas/CreatePropertyBody" },
                    // ส่วนข้อมูลไฟล์รูป
                    {
                      // ระบุว่าเป็น object
                      type: "object",
                      // กำหนด properties ที่เพิ่มเข้ามา
                      properties: {
                        // ฟิลด์ images สำหรับไฟล์หลายรูป
                        images: {
                          // ประเภทเป็น array
                          type: "array",
                          // แต่ละรายการเป็นไฟล์แบบ binary
                          items: { type: "string", format: "binary" },
                        // ปิดฟิลด์ images
                        },
                      // ปิด properties ของส่วนรูปภาพ
                      },
                    // ปิดอ็อบเจ็กต์ส่วนรูปภาพ
                    },
                  // ปิด allOf
                  ],
                // ปิด schema ของ multipart/form-data
                },
              // ปิด content type multipart/form-data
              },
            // ปิด content ของ requestBody
            },
          // ปิด requestBody
          },
          // รูปแบบ response ที่เป็นไปได้ของ POST
          responses: {
            // กรณีสร้างสำเร็จ
            200: {
              // คำอธิบาย response 200
              description: "Property created",
              // เนื้อหาที่ตอบกลับ
              content: {
                // ชนิดข้อมูล JSON
                "application/json": {
                  // ใช้ Property schema ในการตอบกลับ
                  schema: { $ref: "#/components/schemas/Property" },
                // ปิด application/json
                },
              // ปิด content
              },
            // ปิด response 200
            },
            // กรณียังไม่ผ่านการยืนยันตัวตน
            401: {
              // คำอธิบาย response 401
              description: "Unauthorized",
              // เนื้อหาที่ตอบกลับ
              content: {
                // ชนิดข้อมูล JSON
                "application/json": {
                  // ใช้ ErrorResponse schema
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                // ปิด application/json
                },
              // ปิด content
              },
            // ปิด response 401
            },
            // กรณีเกิดข้อผิดพลาดฝั่งเซิร์ฟเวอร์
            500: {
              // คำอธิบาย response 500
              description: "Create failed",
              // เนื้อหาที่ตอบกลับ
              content: {
                // ชนิดข้อมูล JSON
                "application/json": {
                  // ใช้ ErrorResponse schema
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                // ปิด application/json
                },
              // ปิด content
              },
            // ปิด response 500
            },
          // ปิด responses ของ POST
          },
        // ปิดเมทอด POST
        },
      // ปิด endpoint /api/properties
      },
      // endpoint สำหรับจัดการประกาศรายตัวตาม id
      "/api/properties/{id}": {
        // เมทอด GET สำหรับดึงประกาศตาม id
        get: {
          // จัดกลุ่มในแท็ก Properties
          tags: ["Properties"],
          // สรุปหน้าที่ของ endpoint
          summary: "Get property by ID",
          // รายการพารามิเตอร์ที่ต้องส่ง
          parameters: [
            // พารามิเตอร์ id ใน path
            {
              // ชื่อพารามิเตอร์
              name: "id",
              // ระบุว่ามาจาก path
              in: "path",
              // บังคับว่าต้องส่ง
              required: true,
              // ประเภทข้อมูลของพารามิเตอร์
              schema: { type: "integer" },
            // ปิดอ็อบเจ็กต์พารามิเตอร์ id
            },
          // ปิดรายการ parameters
          ],
          // รูปแบบ response ของ GET ตาม id
          responses: {
            // กรณีสำเร็จ
            200: {
              // คำอธิบาย response 200
              description: "Property details",
              // เนื้อหาที่ตอบกลับ
              content: {
                // ชนิดข้อมูล JSON
                "application/json": {
                  // ใช้ Property schema
                  schema: { $ref: "#/components/schemas/Property" },
                // ปิด application/json
                },
              // ปิด content
              },
            // ปิด response 200
            },
            // กรณีไม่พบข้อมูล
            404: {
              // คำอธิบาย response 404
              description: "Property not found",
              // เนื้อหาที่ตอบกลับ
              content: {
                // ชนิดข้อมูล JSON
                "application/json": {
                  // ใช้ ErrorResponse schema
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                // ปิด application/json
                },
              // ปิด content
              },
            // ปิด response 404
            },
            // กรณีเซิร์ฟเวอร์ผิดพลาด
            500: {
              // คำอธิบาย response 500
              description: "Server error",
              // เนื้อหาที่ตอบกลับ
              content: {
                // ชนิดข้อมูล JSON
                "application/json": {
                  // ใช้ ErrorResponse schema
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                // ปิด application/json
                },
              // ปิด content
              },
            // ปิด response 500
            },
          // ปิด responses ของ GET ตาม id
          },
        // ปิดเมทอด GET ตาม id
        },
        // เมทอด PATCH สำหรับแก้ไขประกาศตาม id
        patch: {
          // จัดกลุ่มในแท็ก Properties
          tags: ["Properties"],
          // สรุปหน้าที่ของ endpoint
          summary: "Update property by ID",
          // คำอธิบายเพิ่มเติม
          description: "Only owner can update. Supports appending new images.",
          // ระบุว่าต้องผ่าน UserIdHeader
          security: [{ UserIdHeader: [] }],
          // รายการพารามิเตอร์ที่ต้องส่ง
          parameters: [
            // พารามิเตอร์ id ใน path
            {
              // ชื่อพารามิเตอร์
              name: "id",
              // ระบุว่ามาจาก path
              in: "path",
              // บังคับว่าต้องส่ง
              required: true,
              // ประเภทข้อมูลเป็น integer
              schema: { type: "integer" },
            // ปิดอ็อบเจ็กต์พารามิเตอร์
            },
          // ปิดรายการ parameters
          ],
          // กำหนด request body
          requestBody: {
            // บังคับว่าต้องมี body
            required: true,
            // รูปแบบ content ที่รองรับ
            content: {
              // รองรับ multipart/form-data
              "multipart/form-data": {
                // schema ของข้อมูลที่รับเข้า
                schema: {
                  // รวม schema หลายส่วนเข้าด้วยกัน
                  allOf: [
                    // schema ฟิลด์ที่อัปเดตได้
                    { $ref: "#/components/schemas/UpdatePropertyBody" },
                    // schema ฟิลด์รูปภาพที่แนบเพิ่ม
                    {
                      // ระบุว่าเป็น object
                      type: "object",
                      // กำหนด properties
                      properties: {
                        // ฟิลด์ images สำหรับแนบรูปใหม่
                        images: {
                          // เป็น array ของไฟล์
                          type: "array",
                          // แต่ละรายการเป็น binary file
                          items: { type: "string", format: "binary" },
                        // ปิดฟิลด์ images
                        },
                      // ปิด properties
                      },
                    // ปิดอ็อบเจ็กต์ส่วนรูปภาพ
                    },
                  // ปิด allOf
                  ],
                // ปิด schema
                },
              // ปิด multipart/form-data
              },
            // ปิด content
            },
          // ปิด requestBody
          },
          // response ของ PATCH
          responses: {
            // กรณีอัปเดตสำเร็จ
            200: {
              // คำอธิบาย response 200
              description: "Property updated",
              // เนื้อหาที่ตอบกลับ
              content: {
                // ชนิดข้อมูล JSON
                "application/json": {
                  // ใช้ Property schema
                  schema: { $ref: "#/components/schemas/Property" },
                // ปิด application/json
                },
              // ปิด content
              },
            // ปิด response 200
            },
            // กรณีไม่ผ่านการยืนยันตัวตน
            401: {
              // คำอธิบาย response 401
              description: "Unauthorized",
              // เนื้อหาที่ตอบกลับ
              content: {
                // ชนิดข้อมูล JSON
                "application/json": {
                  // ใช้ ErrorResponse schema
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                // ปิด application/json
                },
              // ปิด content
              },
            // ปิด response 401
            },
            // กรณีไม่ใช่เจ้าของประกาศ
            403: {
              // คำอธิบาย response 403
              description: "Forbidden (not owner)",
              // เนื้อหาที่ตอบกลับ
              content: {
                // ชนิดข้อมูล JSON
                "application/json": {
                  // ใช้ ErrorResponse schema
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                // ปิด application/json
                },
              // ปิด content
              },
            // ปิด response 403
            },
            // กรณีเกิดข้อผิดพลาดฝั่งเซิร์ฟเวอร์
            500: {
              // คำอธิบาย response 500
              description: "Update failed",
              // เนื้อหาที่ตอบกลับ
              content: {
                // ชนิดข้อมูล JSON
                "application/json": {
                  // ใช้ ErrorResponse schema
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                // ปิด application/json
                },
              // ปิด content
              },
            // ปิด response 500
            },
          // ปิด responses ของ PATCH
          },
        // ปิดเมทอด PATCH
        },
        // เมทอด DELETE สำหรับลบประกาศตาม id
        delete: {
          // จัดกลุ่มในแท็ก Properties
          tags: ["Properties"],
          // สรุปหน้าที่ของ endpoint
          summary: "Delete property by ID",
          // คำอธิบายเพิ่มเติม
          description: "Only owner can delete. Also removes uploaded image files.",
          // ระบุว่าต้องผ่าน UserIdHeader
          security: [{ UserIdHeader: [] }],
          // รายการพารามิเตอร์ที่ต้องส่ง
          parameters: [
            // พารามิเตอร์ id ใน path
            {
              // ชื่อพารามิเตอร์
              name: "id",
              // ระบุว่ามาจาก path
              in: "path",
              // บังคับว่าต้องส่ง
              required: true,
              // ประเภทข้อมูลเป็น integer
              schema: { type: "integer" },
            // ปิดอ็อบเจ็กต์พารามิเตอร์
            },
          // ปิดรายการ parameters
          ],
          // response ของ DELETE
          responses: {
            // กรณีลบสำเร็จ
            200: {
              // คำอธิบาย response 200
              description: "Property deleted",
              // เนื้อหาที่ตอบกลับ
              content: {
                // ชนิดข้อมูล JSON
                "application/json": {
                  // schema ของผลลัพธ์เมื่อสำเร็จ
                  schema: {
                    // เป็น object
                    type: "object",
                    // ฟิลด์ภายใน object
                    properties: {
                      // ข้อความยืนยันการลบ
                      message: { type: "string", example: "Deleted" },
                    // ปิด properties
                    },
                  // ปิด schema
                  },
                // ปิด application/json
                },
              // ปิด content
              },
            // ปิด response 200
            },
            // กรณีไม่ผ่านการยืนยันตัวตน
            401: {
              // คำอธิบาย response 401
              description: "Unauthorized",
              // เนื้อหาที่ตอบกลับ
              content: {
                // ชนิดข้อมูล JSON
                "application/json": {
                  // ใช้ ErrorResponse schema
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                // ปิด application/json
                },
              // ปิด content
              },
            // ปิด response 401
            },
            // กรณีไม่ใช่เจ้าของประกาศ
            403: {
              // คำอธิบาย response 403
              description: "Forbidden (not owner)",
              // เนื้อหาที่ตอบกลับ
              content: {
                // ชนิดข้อมูล JSON
                "application/json": {
                  // ใช้ ErrorResponse schema
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                // ปิด application/json
                },
              // ปิด content
              },
            // ปิด response 403
            },
            // กรณีเกิดข้อผิดพลาดฝั่งเซิร์ฟเวอร์
            500: {
              // คำอธิบาย response 500
              description: "Delete failed",
              // เนื้อหาที่ตอบกลับ
              content: {
                // ชนิดข้อมูล JSON
                "application/json": {
                  // ใช้ ErrorResponse schema
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                // ปิด application/json
                },
              // ปิด content
              },
            // ปิด response 500
            },
          // ปิด responses ของ DELETE
          },
        // ปิดเมทอด DELETE
        },
      // ปิด endpoint /api/properties/{id}
      },
      "/api/properties/stats": {
        get: {
          tags: ["Properties"],
          summary: "Get property statistics",
          description: "Returns total properties grouped by type and status. Useful for dashboards and summary cards.",
          responses: {
            200: {
              description: "Property statistics",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/PropertyStats" },
                },
              },
            },
            500: {
              description: "Server error",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                },
              },
            },
          },
        },
      },
      "/api/properties/{id}/similar": {
        get: {
          tags: ["Properties"],
          summary: "Get similar properties",
          description: "Returns up to 6 available properties with the same type and city as the current listing.",
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "integer" },
            },
          ],
          responses: {
            200: {
              description: "Similar properties",
              content: {
                "application/json": {
                  schema: {
                    type: "array",
                    items: { $ref: "#/components/schemas/Property" },
                  },
                },
              },
            },
            404: {
              description: "Property not found",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                },
              },
            },
            500: {
              description: "Server error",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                },
              },
            },
          },
        },
      },
      "/api/properties/{id}/status": {
        patch: {
          tags: ["Properties"],
          summary: "Update property status",
          description: "Requires x-user-id header. Only the owner or admin can change the property status.",
          security: [{ UserIdHeader: [] }],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "integer" },
            },
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/UpdatePropertyStatusBody" },
              },
            },
          },
          responses: {
            200: {
              description: "Property status updated",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/PropertyStatusResponse" },
                },
              },
            },
            400: {
              description: "Invalid property id or status",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                },
              },
            },
            401: {
              description: "Unauthorized",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                },
              },
            },
            403: {
              description: "Forbidden (not owner or admin)",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                },
              },
            },
            404: {
              description: "Property not found",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                },
              },
            },
            500: {
              description: "Server error",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                },
              },
            },
          },
        },
      },
    // ปิดส่วน paths
    },
  // ปิด definition
  },
  // รายการไฟล์สำหรับสแกน JSDoc annotation (ตอนนี้ไม่ใช้ จึงเป็นอาร์เรย์ว่าง)
  apis: [],
// ปิด options
};

// สร้าง swagger spec จาก options เพื่อส่งออกไปใช้งานในไฟล์อื่น
export const swaggerSpec = swaggerJSDoc(options);
