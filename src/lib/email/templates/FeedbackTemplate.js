import { EmailLayout } from "@/lib/email/templates/EmailLayout";

export function FeedbackTemplate({ rating, reason, improvement, locale }) {
  const isThai = locale === "th";

  // สร้างดาวสำหรับแสดง rating
  const stars = "⭐".repeat(rating) + "☆".repeat(10 - rating);

  const content = `
    <div class="rating-section">
        <div class="field-label">${isThai ? "คะแนนที่ให้" : "Rating"}</div>
        <div class="stars">${stars}</div>
        <div class="rating-text">${rating}/10</div>
    </div>

    <div class="field reason-section">
        <span class="field-label">${isThai ? "เหตุผล" : "Reason"}</span>
        <div class="field-value">${
          reason || `<span class="empty-value">${isThai ? "ไม่ได้ระบุ" : "Not specified"}</span>`
        }</div>
    </div>

    <div class="field improvement-section">
        <span class="field-label">${isThai ? "ข้อเสนอแนะเพิ่มเติม" : "Improvement Suggestions"}</span>
        <div class="field-value">${
          improvement ||
          `<span class="empty-value">${isThai ? "ไม่มีข้อเสนอแนะเพิ่มเติม" : "No additional suggestions"}</span>`
        }</div>
    </div>
  `;

  return EmailLayout({
    children: content,
    language: locale,
  });
}
