This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


#  Game Vault

โปรเจกต์นี้เป็นเว็บแอปพลิเคชันสำหรับการดูขอข้อมูลเกมต่างๆ จาก rawg.io โดยใช้ Next.js เป็นเฟรมเวิร์กหลักเพื่อพัฒนาและจัดการการแสดงผลหน้าเว็บ รวมถึงใช้ Tailwind CSS สำหรับการตกแต่งหน้าตาของแอปพลิเคชัน ข้อมูลเกมทั้งหมดจะถูกดึงมาจากเว็บไซต์ rawg ซึ่งให้ข้อมูลเกี่ยวกับเกมต่างๆ ทั้งรายละเอียด, รูปภาพ, และข้อมูลอื่นๆ ที่เกี่ยวข้อง โดยมีการเก็บข้อมูลเข้า pgadmin4 เป็น database


## Table of Contents
- [Installation](#installation)
- [API Usage](#api-usage)
  - [External API](#external-api)
  - [Internal API](#internal-api)
- [Contributing](#contributing)
- [License](#license)

---

## Installation


1. **Clone the repository**
```bash
git clone https://github.com/ImoYs/game-vault.git
cd game-vault
```
2.  **Install dependencies**
```bash
npm install
npm install swiper 
npm install @auth/prisma-adapter
npm install date-fns
npm install react-icons
npm iinstall framer-motion
```
3.  **Set up environment variables** 
สร้างไฟล์ .env.local ใน root directory ของโปรเจกต์ และเพิ่มค่าตัวแปร
```bash
NEXT_PUBLIC_BASE_URL=https://api.example.com
NEXT_PUBLIC_API_KEY=your_api_key_here
DATABASE_URL=”postgresql://postgres:password@locakhost:54321/gamevault”
```
ต้องเพิ่ม database ด้วยปะเพราะว่าใช้

4.  **Set up environment variables**
```bash
npm run dev
```
5.  **Open your browser**
เปิดเบราว์เซอร์และไปที่ http://localhost:3000 เพื่อดูเว็บแอปพลิเคชัน




*API Usage*

External API
สำหรับการเรียกใช้ API จากภายนอก ใช้ fetch เพื่อดึงข้อมูลจาก API ที่ให้บริการโดยที่

/games/{id}: ดึงข้อมูลเกมโดยใช้ ID ของเกม
Parameters:
    id: รหัสเกม (required)
แล้วข้อมูลที่ใช้
{
  game.background_image
   game.name
    game.genres
    game.platform
    game.description_raw
    game.tags
    game.reddit_ur

}
/games/{game_pk}/additions: ดึงข้อมูล DLC's ของเกมโดยใช้ ID ของเกม
addition.id
addition.name
addition.rating
addition.platforms


## API Reference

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


