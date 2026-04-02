import swaggerJsDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

// การตั้งค่า Swagger พื้นฐาน
const swaggerOptions = {
  swaggerDefinition: {
    openapi: "3.0.0",
    info: {
      title: "Udee Webpage API",
      version: "1.0.0",
      description: "API Documentation สำหรับการค้นหา การกรอง การเรียงลำดับ และดึงรายละเอียดอสังหาริมทรัพย์",
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Local server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
  },
  // กำหนดเส้นทางไฟล์ที่มี JSDoc สำหรับ Swagger
  apis: ["./src/routes/*.js"],
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);

export { swaggerUi, swaggerDocs };
