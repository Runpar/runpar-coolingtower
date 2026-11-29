import { emailStyles } from "@/lib/email/styles/emailStyles";
export function EmailLayout({ children, language }) {
  const isThai = language === "th";

  return `
    <!DOCTYPE html>
    <html lang="${isThai ? "th" : "en"}">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Email Template</title>
        <style>
            ${emailStyles}
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>${isThai ? "📝 ข้อเสนอแนะเว็ปไซต์รันภา" : "📝 Feedback"}</h1>
            </div>
            
            <div class="content">
                ${children}
            </div>

            <div class="footer">
                <p>${
                  isThai ? "ส่งมาจากระบบเก็บข้อเสนอแนะเว็ปไซต์รันภา" : "Sent from website feedback system "
                } • ${new Date().toLocaleDateString()}</p>
            </div>
        </div>
    </body>
    </html>
  `;
}
