# Welcome to your Expo app 👋

> **Figma Prototype (ใบงานที่ 2):** https://www.figma.com/design/vzRqnZbmxnOC1DryP5A5MO/Untitled?node-id=0-1&t=ngtSkMOoPcp6smuS-1  
> **แผนภาพและภาพหน้าจอ:** โฟลเดอร์ `design/`

## Assignment 2: แอปยืม-คืนอุปกรณ์ของแผนก

- **FR (อย่างน้อย 5 ข้อ):** ดูรายการอุปกรณ์ที่ว่าง, ส่งคำขอยืม, อนุมัติ/ปฏิเสธคำขอ, แจ้งคืน/ดูประวัติ, ตรวจสอบและรับคืนอุปกรณ์[cite: 1]
- **NFR (อย่างน้อย 3 ข้อ):** โหลดรายการภายใน 2 วินาที, ตรวจสิทธิ์ตามบทบาทและกันการยืมซ้ำ, รองรับหน้าจอมือถือและแจ้งเตือนเมื่อ API ผิดพลาด[cite: 1]
- **User Story (อย่างน้อย 5 ข้อ):** นักศึกษาดูของว่าง/ขอยืม/ดูสถานะ/ดูวันครบกำหนดคืน, เจ้าหน้าที่อนุมัติคำขอและบันทึกการรับคืน[cite: 1]
- **Use Case Description:** ส่งคำขอยืมอุปกรณ์ (`POST /api/loans` → สถานะ `PENDING` หรือ `409 Conflict` หากไม่ว่าง)[cite: 1]

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started
...
