#  Book Collection API

ระบบ RESTful API สำหรับจัดการ “คอลเลกชันหนังสือส่วนตัว”  
รองรับการสมัครสมาชิก เข้าสู่ระบบด้วย JWT Authentication และจัดการข้อมูลหนังสือของผู้ใช้แต่ละคน

ออกแบบตามหลัก RESTful API พร้อมแนวคิดด้านความปลอดภัย และการแยกข้อมูลตามผู้ใช้งาน (Owner-based Authorization)

---

# วัตถุประสงค์ของโปรเจกต์

โปรเจกต์นี้ถูกพัฒนาเพื่อ:

- เป็นระบบจัดการหนังสือสำหรับผู้ใช้งานแต่ละคน
- ฝึกพัฒนา Backend ตามมาตรฐานอุตสาหกรรม
- แสดงความสามารถด้าน Node.js, Express และ PostgreSQL
- ใช้เป็นผลงานประกอบการสมัครงาน Junior Backend Developer

---

# ความสามารถของระบบ

- สมัครสมาชิก (Register) 
- เข้าสู่ระบบ (Login) ด้วย JWT 
- ออกจากระบบ (Logout) 
- จัดการหนังสือ (เพิ่ม / ดู / แก้ไข / ลบ) 
- ผู้ใช้แต่ละคนสามารถจัดการได้เฉพาะหนังสือของตนเองเท่านั้น (Owner-based Authorization)

---

# Tech Stack - เทคโนโลยีที่ใช้

- Node.js
- Express.js
- PostgreSQL
- JWT (jsonwebtoken)
- bcrypt
- dotenv
- Swagger (API Documentation)

---

แนวคิดการแบ่งโครงสร้าง:
- routes → จัดการเส้นทาง API
- controllers → จัดการ business logic
- middlewares → ตรวจสอบ JWT และสิทธิ์ผู้ใช้
- config → การเชื่อมต่อฐานข้อมูล

---

# ⚙️ วิธีติดตั้งและใช้งาน

## 1. Clone โปรเจกต์

```bash
git clone <your-repository-url>
cd book-collection-api
```

## 2. ติดตั้ง dependencies

```bash
npm install
```

## 3. สร้างไฟล์ `.env`

สร้างไฟล์ `.env` ที่ root ของโปรเจกต์ และใส่ค่าดังนี้:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=book_collection
PORT=4000
JWT_SECRET=your_secret_key
```

หมายเหตุ:
- ใช้ `.env.example` 

---

## 4. สร้างฐานข้อมูล

สร้าง database ใน PostgreSQL:

```sql
CREATE DATABASE book-collection;
```

จากนั้นรันไฟล์ `database.sql` เพื่อสร้างตาราง

---

## 5. รันเซิร์ฟเวอร์

```bash
npm run dev
```

หรือ

```bash
npm start
```

เซิร์ฟเวอร์จะทำงานที่:

```
http://localhost:4000
```

---

#  การยืนยันตัวตน (Authentication)

หลังจาก Login สำเร็จ ระบบจะส่ง JWT Token กลับมา:

```json
{
  "success": true,
  "token": "your_jwt_token"
}
```

API สำหรับจัดการหนังสือจำเป็นต้องส่ง JWT Token ใน Header:

```
Authorization: Bearer <your_token>
```

---

# รายการ API

##  ระบบผู้ใช้ (Auth)

| Method | Endpoint | คำอธิบาย |
|--------|----------|------------|
| POST | /auth/register | สมัครสมาชิก |
| POST | /auth/login | เข้าสู่ระบบ |
| POST | /auth/logout | ออกจากระบบ |

ตัวอย่าง Request (Login):

```json
{
  "email": "user@example.com",
  "password": "123456"
}
```
---

## ระบบหนังสือ (Books) [ต้องมี Token]

| Method | Endpoint | คำอธิบาย |
|--------|----------|------------|
| POST | /books | เพิ่มหนังสือ |
| GET | /books | ดูหนังสือทั้งหมดของผู้ใช้ |
| GET | /books/:id | ดูรายละเอียดหนังสือ |
| PUT | /books/:id | แก้ไขข้อมูลหนังสือ |
| DELETE | /books/:id | ลบหนังสือ |

ตัวอย่าง Request (เพิ่มหนังสือ):

```json
{
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "category": "Programming"
}
```

---

# แนวคิดด้านความปลอดภัย

- เข้ารหัสรหัสผ่านด้วย bcrypt
- ใช้ JWT Authentication
- ตรวจสอบ user_id ก่อนเข้าถึงข้อมูลหนังสือ
- ใช้ Parameterized Query ป้องกัน SQL Injection

---

# เอกสาร API (Swagger)

สามารถดูเอกสาร API ได้ที่:

```
http://localhost:4000/api-docs
```

เหมาะสำหรับ:
- Frontend Developer
- QA
- ผู้ที่ต้องการทดสอบ API ผ่าน Browser

---

# 👩‍💻 ผู้พัฒนา

พัฒนาโดย: สุภาพร มลิวัลย์  
สำหรับใช้เป็นผลงานประกอบการเรียน Backend 5 - Mini Project
