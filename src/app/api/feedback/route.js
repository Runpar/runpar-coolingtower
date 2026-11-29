// app/api/feedback/route.js
import nodemailer from "nodemailer";
import { FeedbackTemplate } from "@/lib/email/templates/FeedbackTemplate";

// ✅ ฟังก์ชันช่วยตั้งค่า CORS headers
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

// ✅ สร้าง transporter สำหรับ Nodemailer
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_FROM,
    pass: process.env.EMAIL_APP_PASSWORD,
  },
  tls: {
    rejectUnauthorized: false,
  },
});

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: corsHeaders,
  });
}

export async function GET(req) {
  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: corsHeaders,
  });
}

export async function POST(req) {
  try {
    const { rating, reason, improvement, locale, token } = await req.json();

    if (!token) {
      return new Response(JSON.stringify({ success: false, error: "Missing Turnstile token" }), {
        status: 400,
        headers: corsHeaders,
      });
    }

    // ✅ ตรวจสอบ Turnstile token กับ Cloudflare
    const cfResponse = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        secret: process.env.TURNSTILE_SECRET_KEY,
        response: token,
      }),
    });

    const cfResult = await cfResponse.json();

    if (!cfResult.success) {
      return new Response(
        JSON.stringify({
          success: false,
          error: "Turnstile verification failed",
        }),
        { status: 400, headers: corsHeaders },
      );
    }

    const isThai = locale === "th";
    const subject = isThai ? `⭐ ข้อเสนอแนะใหม่ (คะแนน: ${rating}/10)` : `⭐ New Feedback (Rating: ${rating}/10)`;

    const htmlContent = FeedbackTemplate({
      rating,
      reason,
      improvement,
      locale,
    });

    const recipients = ["runpar2025@gmail.com", "lucknapha.joy@gmail.com"];

    for (const email of recipients) {
      await transporter.sendMail({
        from: process.env.EMAIL_FROM,
        to: email,
        subject,
        html: htmlContent,
      });
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: corsHeaders,
    });
  } catch (error) {
    console.error("Email send error:", error);
    return new Response(JSON.stringify({ success: false, error: error.message }), {
      status: 500,
      headers: corsHeaders,
    });
  }
}
