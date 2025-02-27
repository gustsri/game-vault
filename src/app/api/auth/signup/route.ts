// /src/app/api/auth/signup/route.ts

import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { NextResponse } from 'next/server'; // 👈 Import NextResponse

const prisma = new PrismaClient();

export async function POST(req: Request) { // 👈 Named export for POST
  try {
    const { name, username, email, password } = await req.json(); // 👈 รับ username จาก request body

    if (!name || !username || !email || !password) { // 👈 ตรวจสอบ username ด้วย
      return NextResponse.json({ error: "Missing fields" }, { status: 400 }); // 👈 ใช้ NextResponse.json
    }

    const existingEmailUser = await prisma.user.findUnique({ where: { email } });
    if (existingEmailUser) {
      return NextResponse.json({ error: "Email already exists" }, { status: 400 }); // 👈 ใช้ NextResponse.json
    }

    const existingUsernameUser = await prisma.user.findUnique({ where: { username } }); // 👈 ตรวจสอบ username ซ้ำ
    if (existingUsernameUser) {
      return NextResponse.json({ error: "Username already taken" }, { status: 400 }); // 👈 ใช้ NextResponse.json
    }

    // ✅ เข้ารหัสรหัสผ่านก่อนบันทึก
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
      data: { name, username, email, password: hashedPassword }, // 👈 บันทึก username ลง database ด้วย
    });

    return NextResponse.json({ message: "User created successfully" }, { status: 201 }); // 👈 ใช้ NextResponse.json
  } catch (error) {
    console.error("Signup Error:", error); // ✅ Log error for debugging
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 }); // 👈 ใช้ NextResponse.json
  } finally {
    await prisma.$disconnect();
  }
}