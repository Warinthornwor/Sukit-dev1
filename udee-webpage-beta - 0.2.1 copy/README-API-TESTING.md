# คู่มือการเตรียมความพร้อมและทดสอบ API (The Query Master)

ไฟล์คู่มือนี้จัดทำขึ้นเพื่อเตรียมใช้ส่งอาจารย์และอธิบายการทำงานของระบบ API ทั้งหมด โดยครอบคลุมตั้งแต่การเปิดเซิร์ฟเวอร์, การใช้ Swagger, การดู Return Code, ไปจนถึงการเขียนเรียก API จาก Frontend

---

## 1. ชุดคำสั่งให้พร้อมทำงาน (Startup Commands)

โปรเจกต์นี้แบ่งเป็น 2 ส่วนคือ **Backend (Node.js/Express)** และ **Frontend (React/Vite)**

**การรัน Backend:**
1. เปิด Terminal ใหม่แล้วเข้าไปที่โฟลเดอร์ `backend`
   ```bash
   cd backend
   ```
2. รันเซอร์วิส Database (ตัว Docker ต้องเปิดอยู่)
   ```bash
   docker-compose up -d
   ```
3. สั่งรันเซิร์ฟเวอร์ Backend
   ```bash
   npm run dev
   ```
   *(Backend จะรันอยู่ที่ http://localhost:3000)*

**การรัน Frontend:**
1. เปิด Terminal ใหม่อีกหน้าต่าง แล้วเข้าไปที่โฟลเดอร์ `frontend`
   ```bash
   cd frontend
   ```
2. ติดตั้งแพ็กเกจ (ถ้ายังไม่เคยติดตั้ง)
   ```bash
   npm install
   ```
3. รันระบบ Frontend
   ```bash
   npm run dev
   ```
   *(Frontend จะรันอยู่ที่ http://localhost:5173)*

---

## 2. การตรวจสอบและทดสอบระบบด้วย Swagger

ผมได้ทำการติดตั้งและตั้งค่า **Swagger UI** ให้ครอบคลุม API ของอสังหาริมทรัพย์ไว้แล้ว เพื่อให้ตรวจเช็คได้ง่าย 
เมื่อรัน Backend เสร็จให้เปิดหน้าเว็บเบราว์เซอร์ไปที่:

👉 **URL เวิกหน้า Swagger:** [http://localhost:3000/api-docs](http://localhost:3000/api-docs)

ในหน้านี้จะอธิบายทั้ง:
- ช่องให้กรอก Parameter เช่น `search`, `priceMin`, `priceMax`
- คุณสามารถกดปุ่ม **Try it out** แล้วพิมพ์ค่าต่างๆ เพื่อดูข้อมูลที่ระบบตอบกลับ (Response) ออกมาได้ทันที

---

## 3. ทดสอบโดยดูผลลัพธ์ Return Code (HTTP Status Codes)

การทำงานของ API ที่เขียนไว้ จะมีการส่ง HTTP Status Code กลับมาเพื่อบอกสถานะการทำงาน ดังนี้:

- **200 (OK):** 
  - เกิดขึ้นเมื่อการดึงข้อมูล "สำเร็จ" 
  - *ตัวอย่าง:* การค้นหาเจอข้อมูลตามปกติ (แม้จะหาไม่เจอแต่ทำงานสำเร็จก็จะได้ 200 พร้อม `data: []`)
- **404 (Not Found):**
  - เกิดขึ้นที่ API `GET /api/properties/:id` หากเราใส่เลข ID ของอสังหาริมทรัพย์ที่ **"ไม่มีอยู่ในระบบ"** (ถูกลบหรือใส่เลขมั่ว) 
  - *ตัวอย่างการทดสอบ:* ลองเรียก `http://localhost:3000/api/properties/999`
- **500 (Internal Server Error):**
  - เกิดเมื่อโค้ดฝั่งเซิร์ฟเวอร์มีปัญหา หรือ Database ล่ม/ปิดการเชื่อมต่อ
  - *เช่น:* ถ้าเราลืมรัน `docker-compose up -d` เซิร์ฟเวอร์จะคืนค่า 500 เพราะรัน Query ไม่ได้

---

## 4. เตรียมการเรียกใช้ API ด้วย Postman

ถ้าอาจารย์ต้องการให้ทดสอบผ่าน Postman สามารถทำได้ตามขั้นตอนง่ายๆ ดังนี้

**1. หาข้อมูล Listings (Search, Filter, Sort, Pagination)**
- **Method:** `GET`
- **URL:** `http://localhost:3000/api/properties`
- **Params ที่ลองใส่ได้ (ใส่ในแท็บ Params ของ Postman):**
  - `search` = `bangkok` หรือ `บ้าน`
  - `priceMin` = `2000000`
  - `priceMax` = `5000000`
  - `type` = `HOUSE`
  - `sortBy` = `price_asc` (ถูกไปแพง) หรือ `rating_desc` (ยอดนิยม)
  - `page` = `1`
  - `limit` = `10`

**2. ดูข้อมูลอสังหาฯ แยกตาม ID**
- **Method:** `GET`
- **URL:** `http://localhost:3000/api/properties/1` *(ลองเปลี่ยนเลข 1 เป็นข้อมูลล่าสุดของคุณ)*

---

## 5. ชุดคำสั่ง Front End ที่เรียกใช้ API (ตัวอย่างการเขียน)

ฝั่ง Frontend ส่วนนี้เราจะใช้ `fetch` API ดึงข้อมูลมาแสดงผลใน Component (React) สามารถก๊อปปี้ไปปรับใช้ได้เลยครับ

**ตัวอย่างฟังก์ชันเรียก /api/properties (ตอนสั่งค้นหาหรือกรอง):**
```javascript
// ฟังก์ชันนี้เรียกใช้งานเมื่อกดปุ่มค้นหา หรือตอนเข้าหน้าแรก
const fetchProperties = async (filters) => {
  try {
    // 1. นำข้อมูลตัวกรองมาปั้นเป็น Query String (เช่น ?search=condo&priceMax=5000000)
    const queryParams = new URLSearchParams(filters).toString();
    
    // 2. เรียกไปที่ Backend
    const response = await fetch(`http://localhost:3000/api/properties?${queryParams}`);
    
    // 3. ตรวจสอบ Return Code ถ้าระบบตอบ 200 โค้ดจะผ่านไปบรรทัดต่อไป
    if (!response.ok) {
      throw new Error(`Error: ${response.status}`); // ดักจับ Error เผื่อได้ 500
    }

    // 4. แกะข้อมูล JSON ออกมาใช้งาน
    const result = await response.json();
    
    if (result.success) {
      console.log("รายการบ้าน/คอนโด:", result.data);
      console.log("ข้อมูลแบ่งหน้า:", result.currentPage, "จาก", result.totalPages);
      // นำ result.data ไป set state ใส่ ui ต่อได้เลย
    }
  } catch (error) {
    console.error("เกิดข้อผิดพลาดในการโหลดข้อมูล:", error);
  }
};

// ตัวอย่างการเรียกใช้: ค้นหาบ้าน ราคาไม่เกิน 5 ล้านบาท
// fetchProperties({ search: "บ้าน", priceMax: 5000000, type: "HOUSE", page: 1 });
```

**ตัวอย่างฟังก์ชันดึงรายละเอียดเต็ม (เมื่อกดดูรายละเอียด):**
```javascript
const fetchPropertyDetail = async (id) => {
  try {
    const response = await fetch(`http://localhost:3000/api/properties/${id}`);
    
    if (response.status === 404) {
      alert("ไม่พบอสังหาฯ นี้ในระบบ"); // โชว์กรณีเข้าแล้วไม่เจอ
      return;
    }
    
    const result = await response.json();
    if (result.success) {
      console.log("รายละเอียดอสังหาฯ แบบเต็ม:", result.data);
    }
  } catch (error) {
    console.error("ระบบขัดข้อง:", error);
  }
};
```
