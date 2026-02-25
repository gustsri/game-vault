# 🎮 Game Vault
 
เว็บแอปพลิเคชันสำหรับดูข้อมูลเกมจาก RAWG.io โดยใช้ Next.js และ Tailwind CSS สำหรับการพัฒนาและตกแต่งหน้าตา ข้อมูลเกมจะถูกดึงมาจาก RAWG API และจัดเก็บใน PostgreSQL

## 📌 Features
- ค้นหาเกมจาก RAWG API
- ดูรายละเอียดเกม, DLC, และตัวอย่างเกม
- ระบบคอมเมนต์และรายการเกมที่ชอบ
- จัดเก็บข้อมูลด้วย PostgreSQL

## 📚 Table of Contents
- [Installation](#installation)
- [API Usage](#api-usage)
  - [External API](#external-api)
  - [Internal API](#internal-api)
- [Troubleshooting](#troubleshooting)

---

## 🛠️ Installation

### 1. Clone the repository
```bash
git clone https://github.com/ImoYs/game-vault.git
cd game-vault
2.  **Install dependencies**
```bash
npm install swiper @auth/prisma-adapter date-fns react-icons framer-motion
```
3.  **Set up environment variables** 
สร้างไฟล์ .env.local ใน root directory ของโปรเจกต์ และเพิ่มค่าตัวแปร
```bash
NEXT_PUBLIC_API_KEY=your_api_key_here
NEXTAUTH_SECRET=e//your_AUTH_SECRET
NEXTAUTH_URL=http://localhost:3000
DATABASE_URL=”postgresql://postgres:password@locakhost:54321/gamevault”
```
ต้องเพิ่ม database ด้วยปะเพราะว่าใช้

4.  **Set up environment variables**
```bash
npm run dev
```
5.  **Open your browser**
เปิดเบราว์เซอร์และไปที่ http://localhost:3000 เพื่อดูเว็บแอปพลิเคชัน


## API Reference
## External API

### fetchGames Fetch **Fetch** 
#### `GET /games/`
ดึงข้อมูลเกมทั้งหมด

**Parameters**  
| Parameter | Type   | Required | Description |
| --------- | ------ | -------- | ----------- |
| id        | string | ✅        | รหัสเกม      |

**Response**  
| Field            | Type   | Description    |
| ---------------- | ------ | -------------- |
| name             | string | ชื่อ เกม        |
| background_image | string | รูปภาพของ DLC   |


---

### Fetch Game Additions
#### `GET /games/{id}/additions`
ดึงข้อมูล DLC ของเกมที่ระบุ  

**Parameters**  
| Parameter | Type   | Required | Description |
| --------- | ------ | -------- | ----------- |
| id        | string | ✅        | รหัสเกม      |

**Response**  
| Field            | Type   | Description    |
| ---------------- | ------ | -------------- |
| name             | string | ชื่อ DLC         |
| background_image | string | รูปภาพของ DLC   |
| released         | string | วันที่วางจำหน่าย    |
| rating           | number | คะแนนของ DLC   |
| platforms.name   | string | แพลตฟอร์มที่รองรับ |

---

### Fetch Game Genres
#### `GET /genres`
ดึงข้อมูลหมวดหมู่เกมทั้งหมด  

**Response**  
| Field | Type   | Description     |
| ----- | ------ | --------------- |
| id    | number | รหัสของหมวดหมู่เกม |
| name  | string | ชื่อของหมวดหมู่เกม  |
| description_raw  | string | คำอธิบายของเกม          |
| screenshots  | string | รูปภาพภายในเกม  |

---

### Fetch Game Details
#### `GET /games/{id}`
ดึงข้อมูลเกมโดยใช้ ID  

**Parameters**  
| Parameter | Type   | Required | Description |
| --------- | ------ | -------- | ----------- |
| id        | string | ✅        | รหัสเกม      |

**Response**  
| Field            | Type   | Description           |
| ---------------- | ------ | --------------------- |
| background_image | string | รูปภาพของเกม           |
| name             | string | ชื่อเกม                 |
| genres           | array  | หมวดหมู่ของเกม          |
| platform         | array  | รายชื่อแพลตฟอร์ม         |
| description_raw  | string | คำอธิบายของเกม          |
| tags             | array  | รายการแท็กของเกม       |
| reddit_url       | string | ลิงก์ไปยัง Reddit ของเกม |

---
### Fetch Random Games
#### `GET /games/{id}`
สุ่มเลขเพื่อดึงข้อมูลของเกมนั้น และดึงข้อมูลรูปภาพของเกมจาก `/games/{id}/screenshots`  

**Parameters**  
| Parameter | Type   | Required | Description |
| --------- | ------ | -------- | ----------- |
| id        | string | ✅        | รหัสเกม      |

**Response**  
| Field            | Type   | Description    |
| ---------------- | ------ | -------------- |
| id               | string | รหัสของเกมที่สุ่มได้ |
| background_image | string | รูปภาพของเกม    |
| screenshots      | string | รูปภาพภายในเกม  |
| description_raw  | string | คำอธิบายของเกม   |
| tags.name        | array  | คำอธิบายแนวเกม   |

---

### Fetch Popular Games
#### `GET /games`
ดึงข้อมูลเกมทั้งหมด แล้วกรองด้วยหมวดหมู่ที่เลือก  

**Parameters**  
| Parameter | Type   | Required | Description  |
| --------- | ------ | -------- | ------------ |
| genre     | string | ✅        | หมวดหมู่ของเกม |

**Response**  
| Field            | Type   | Description            |
| ---------------- | ------ | ---------------------- |
| id               | string | รหัสของเกมที่อยู่ในหมวดหมู่นั้น |
| background_image | string | รูปภาพของเกม            |
| name             | string | ชื่อของเกม               |
| rating           | number | คะแนนของเกม            |
| platform         | array  | แพลตฟอร์มที่วางขาย        |

---

### Fetch Game Stores
#### `GET /games/{id}/stores`
ดึงข้อมูลร้านค้าที่ขายเกม โดยใช้ ID ของเกม  

**Parameters**  
| Parameter | Type   | Required | Description |
| --------- | ------ | -------- | ----------- |
| id        | string | ✅        | รหัสเกม      |

**Response**  
| Field | Type   | Description           |
| ----- | ------ | --------------------- |
| id    | number | รหัสของร้านขายเกมออนไลน์ |
| name  | string | ชื่อของร้านขายเกม        |
| url   | string | ลิงก์ไปยังร้านขายเกม      |

---

### Fetch Game Trailer
#### `GET /games/{id}/movies`
ดึงข้อมูลตัวอย่างเกมโดยใช้ ID  

**Parameters**  
| Parameter | Type   | Required | Description |
| --------- | ------ | -------- | ----------- |
| id        | string | ✅        | รหัสเกม      |

**Response**  
| Field    | Type   | Description            |
| -------- | ------ | ---------------------- |
| id       | number | รหัสของวิดีโอตัวอย่าง       |
| data.max | string | URL ของวิดีโอที่มีคุณภาพสูงสุด |
| preview  | string | URL รูปภาพตัวอย่างของวิดีโอ |

---

## Internal API

### Comments

#### GET `/api/comments?gameId={gameId}`
ดึงคอมเมนต์ทั้งหมดของเกมที่ระบุ โดยรวมถึง replies ที่เป็น nested comments ด้วย  

**Parameters:**  
| Parameter | Type   | Description | Required |
| --------- | ------ | ----------- | -------- |
| gameId    | String | รหัสเกม      | ✅        |

**Response:**  
| Field      | Type     | Description                                  |
| ---------- | -------- | -------------------------------------------- |
| comment_id | String   | รหัสคอมเมนต์                                   |
| content    | String   | เนื้อหาคอมเมนต์                                 |
| createdAt  | DateTime | วันที่สร้างคอมเมนต์                               |
| updatedAt  | DateTime | วันที่แก้ไขคอมเมนต์ (ถ้ามี)                         |
| user       | Object   | ข้อมูลผู้ใช้ (id และ name)                        |
| replies    | Array    | รายการ replies ของคอมเมนต์ (โครงสร้างเหมือนหลัก) |

---

#### POST `/api/comments`
เพิ่มคอมเมนต์ใหม่หรือ reply ไปยังคอมเมนต์ที่มีอยู่  

**Parameters:**  
| Parameter | Type   | Description                  | Required |
| --------- | ------ | ---------------------------- | -------- |
| content   | String | เนื้อหาคอมเมนต์หรือ reply        | ✅        |
| gameId    | String | รหัสเกม                       | ✅        |
| parentId  | String | รหัสคอมเมนต์หลัก (ใช้สำหรับ reply) | ❌        |

**Response:**  
คืนค่าคอมเมนต์ที่เพิ่มใหม่ พร้อมข้อมูลผู้ใช้และ replies (ถ้ามี)  

---

#### PATCH `/api/comments`
แก้ไขเนื้อหาของคอมเมนต์  

**Parameters:**  
| Parameter | Type   | Description           | Required |
| --------- | ------ | --------------------- | -------- |
| commentId | String | รหัสคอมเมนต์ที่ต้องการแก้ไข | ✅        |
| content   | String | เนื้อหาที่แก้ไข            | ✅        |

**Response:**  
คืนค่าคอมเมนต์ที่แก้ไขแล้ว พร้อมข้อมูลผู้ใช้และ replies (ถ้ามี)  

---

#### DELETE `/api/comments`
ลบคอมเมนต์และ replies ที่เกี่ยวข้อง  

**Parameters:**  
| Parameter | Type   | Description         | Required |
| --------- | ------ | ------------------- | -------- |
| commentId | String | รหัสคอมเมนต์ที่ต้องการลบ | ✅        |

**Response:**  
คืนค่าข้อความยืนยันการลบ  

---

## Internal API: Account

### Update Account

#### POST `/api/account/update`
อัปเดตข้อมูลบัญชีผู้ใช้  

**Parameters:**  
| Parameter     | Type   | Description      | Required |
| ------------- | ------ | ---------------- | -------- |
| name          | String | ชื่อผู้ใช้            | ✅        |
| username      | String | ชื่อผู้ใช้ (username) | ✅        |
| email         | String | อีเมล             | ✅        |
| password      | String | รหัสผ่านใหม่        | ❌        |
| bio           | String | ข้อมูลเกี่ยวกับผู้ใช้    | ❌        |
| socialLinks   | JSON   | ลิงก์โซเชียลมีเดีย    | ❌        |
| favoriteGames | Array  | รายการเกมที่ชอบ    | ❌        |

**Response:**  
| Field   | Type   | Description        |
| ------- | ------ | ------------------ |
| message | String | ข้อความยืนยันการอัปเดต |
| user    | Object | ข้อมูลผู้ใช้ที่อัปเดตแล้ว   |

---

### Get Account

#### GET `/api/account/get`
ดึงข้อมูลบัญชีผู้ใช้  

**Response:**  
| Field        | Type     | Description      |
| ------------ | -------- | ---------------- |
| id           | String   | รหัสผู้ใช้           |
| name         | String   | ชื่อผู้ใช้            |
| username     | String   | ชื่อผู้ใช้ (username) |
| email        | String   | อีเมล             |
| profileImage | String   | URL รูปโปรไฟล์     |
| bio          | String   | ข้อมูลเกี่ยวกับผู้ใช้    |
| socialLinks  | JSON     | ลิงก์โซเชียลมีเดีย    |
| createdAt    | DateTime | วันที่สร้างบัญชี       |
| updatedAt    | DateTime | วันที่อัปเดตบัญชี      |

---

### Favorite Games

#### GET `/api/account/favorite-games`
ดึงรายการเกมที่ชอบของผู้ใช้  

**Response:**  
| Field          | Type   | Description             |
| -------------- | ------ | ----------------------- |
| externalGameId | Int    | รหัสเกมจากแหล่งข้อมูลภายนอก |
| gameName       | String | ชื่อเกม                   |

---

## Internal API: Favorite Games

### Add Favorite Game

#### POST `/api/favorite/favorite-game`
เพิ่มเกมลงในรายการเกมที่ชอบ  

**Request Body:**  
| Parameter | Type   | Description | Required |
| --------- | ------ | ----------- | -------- |
| gameId    | String | รหัสเกม      | ✅        |

**Response:**  
| Field        | Type   | Description         |
| ------------ | ------ | ------------------- |
| message      | String | ข้อความยืนยันการเพิ่มเกม |
| favoriteGame | Object | ข้อมูลเกมที่เพิ่มลงรายการ |

---

### Remove Favorite Game

#### DELETE `/api/favorite/favorite-game`
ลบเกมออกจากรายการเกมที่ชอบ  

**Request Body:**  
| Parameter | Type   | Description | Required |
| --------- | ------ | ----------- | -------- |
| gameId    | String | รหัสเกม      | ✅        |

**Response:**  
| Field        | Type   | Description            |
| ------------ | ------ | ---------------------- |
| message      | String | ข้อความยืนยันการลบเกม     |
| favoriteGame | Object | ข้อมูลเกมที่ลบออกจากรายการ |

---

### Check Favorite Status

#### GET `/api/favorite/favorite-status?gameId={gameId}`
ตรวจสอบสถานะการชอบเกมของผู้ใช้  

**Parameters:**  
| Parameter | Type   | Description | Required |
| --------- | ------ | ----------- | -------- |
| gameId    | String | รหัสเกม      | ✅        |

**Response:**  
| Field      | Type    | Description                 |
| ---------- | ------- | --------------------------- |
| isFavorite | Boolean | สถานะการชอบเกม (true/false) |



## 🚨 Troubleshooting
### 1. ข้อผิดพลาดในการเชื่อมต่อฐานข้อมูล
- ตรวจสอบว่า DATABASE_URL ในไฟล์ .env.local ถูกต้อง
- ตรวจสอบว่า PostgreSQL server กำลังทำงานอยู่

### 2. ข้อผิดพลาดในการดึงข้อมูลจาก API
- ตรวจสอบว่า NEXT_PUBLIC_API_KEY ถูกต้อง
- ตรวจสอบการเชื่อมต่ออินเทอร์เน็ต
