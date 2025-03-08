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


# Project Name

สั้นๆ เกี่ยวกับโปรเจกต์ของคุณ เช่น โปรเจกต์นี้เป็นเว็บแอปพลิเคชันสำหรับจัดการข้อมูลเกม โดยใช้ Next.js เป็นเฟรมเวิร์กหลัก

## Table of Contents
- [Installation](#installation)
- [API Usage](#api-usage)
  - [External API](#external-api)
  - [Internal API](#internal-api)
- [Contributing](#contributing)
- [License](#license)

---

## Installation

ขั้นตอนการติดตั้งโปรเจกต์บนเครื่อง local:

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/your-repo-name.git
   cd your-repo-name

2.  **Install dependencies**
   ```bash
    npm install

3.  **Set up environment variables**
สร้างไฟล์ .env.local ใน root directory ของโปรเจกต์ และเพิ่มค่าตัวแปร
NEXT_PUBLIC_BASE_URL=https://api.example.com
NEXT_PUBLIC_API_KEY=your_api_key_here

4.  **Set up environment variables**
   ```bash
    npm run dev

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

/game
