// app/utils/email/styles/emailStyles.js
export const emailStyles = `
    body {
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        line-height: 1.6;
        color: #333;
        background-color: #f9f9f9;
        margin: 0;
        padding: 20px;
    }
    .container {
        max-width: 600px;
        margin: 0 auto;
        background: white;
        border-radius: 12px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        overflow: hidden;
    }
    .header {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: gray;
        padding: 30px 20px;
        text-align: center;
    }
    .header h1 {
        margin: 0;
        font-size: 24px;
        font-weight: 600;
    }
    .content {
        padding: 30px;
    }
    .rating-section {
        text-align: center;
        margin-bottom: 25px;
        padding: 20px;
        background: #f8f9fa;
        border-radius: 8px;
    }
    .stars {
        font-size: 28px;
        margin: 10px 0;
    }
    .rating-text {
        font-size: 18px;
        font-weight: 600;
        color: #495057;
    }
    .field {
        margin-bottom: 20px;
        padding: 15px;
        background: #f8f9fa;
        border-radius: 8px;
        border-left: 4px solid #667eea;
    }
    .field-label {
        font-weight: 600;
        color: #495057;
        margin-bottom: 8px;
        display: block;
        font-size: 14px;
        text-transform: uppercase;
        letter-spacing: 0.5px;
    }
    .field-value {
        color: #212529;
        font-size: 16px;
        line-height: 1.5;
    }
    .footer {
        text-align: center;
        padding: 20px;
        background: #f1f3f4;
        color: #6c757d;
        font-size: 14px;
    }
    .empty-value {
        color: #6c757d;
        font-style: italic;
    }
    .improvement-section {
        background: #fff3cd;
        border-left-color: #ffc107;
    }
    .reason-section {
        background: #d1ecf1;
        border-left-color: #0dcaf0;
    }
`;
