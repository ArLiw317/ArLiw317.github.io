/*
 * รายการโปรเจกต์ทั้งหมดของเว็บ — เพิ่ม/แก้โปรเจกต์ที่ไฟล์นี้ไฟล์เดียว
 * The single source of truth for every project shown on the site.
 *
 * field:
 *   id        ชื่อสั้นไม่ซ้ำกัน
 *   name      ชื่อที่แสดง
 *   type      หมวด: 'web' | 'desktop' | 'selfhost' | 'learn'  (ดู TYPES ใน assets/app.js)
 *   status    'live' = เปิดใช้ได้เลย, 'personal' = ใช้ส่วนตัว, 'source' = มีแค่ source code
 *   year      ปีที่อัปเดตล่าสุด
 *   featured  true = การ์ดใหญ่เต็มแถว (ควรมีตัวเดียว)
 *   hue       สีของภาพปก 0–360 (มุมสีแบบ oklch)
 *   art       ภาพปก: ชื่อลายใน ART (assets/app.js) หรือใส่ image: 'assets/img/xxx.png' แทน
 *   desc      คำอธิบาย { th, en }
 *   tags      ป้ายเทคโนโลยี
 *   links     ปุ่ม เรียงตามความสำคัญ — kind: 'live' | 'repo' | 'video'
 */
window.PROJECTS = [
  {
    id: 'cardtool',
    name: 'Card Print Layout Tool',
    type: 'web',
    status: 'live',
    year: 2026,
    featured: true,
    hue: 45,
    art: 'cards',
    desc: {
      th: 'จัดรูปลงกระดาษพิมพ์ (การ์ด / 4×6 นิ้ว / A4) แล้วบันทึกเป็น JPG, ZIP หรือ PDF ใช้งานได้จากเบราว์เซอร์โดยตรง ไม่ต้องติดตั้ง',
      en: 'Lay photos out onto printable sheets (cards / 4×6 in / A4) and save them as JPG, ZIP or PDF. Runs in the browser, nothing to install.'
    },
    tags: ['HTML', 'JPG · ZIP · PDF', 'No install'],
    links: [
      { kind: 'live', url: 'https://arliw317.github.io/cardtool_milky/' },
      { kind: 'repo', url: 'https://github.com/ArLiw317/cardtool_milky' }
    ]
  },
  {
    id: 'jod-money',
    name: 'จดเงิน',
    type: 'web',
    status: 'personal',
    year: 2026,
    hue: 160,
    art: 'ledger',
    desc: {
      th: 'แอปจดรายรับ รายจ่าย และยอดผ่อน เป็น PWA ที่เพิ่มลงหน้าจอ iPhone ได้ จดได้แม้ไม่มีเน็ต แล้ว sync ขึ้น cloud เองเมื่อกลับมาออนไลน์',
      en: 'A personal app for income, expenses and installment plans. A PWA you can add to the iPhone home screen; entries made offline sync to the cloud once you are back online.'
    },
    tags: ['PWA', 'Firebase', 'Offline'],
    links: [
      { kind: 'repo', url: 'https://github.com/ArLiw317/jod_money' },
      { kind: 'live', url: 'https://arliw317.github.io/jod_money/' }
    ]
  },
  {
    id: 'claude-usage',
    name: 'Claude Usage for GNOME',
    type: 'desktop',
    status: 'source',
    year: 2026,
    hue: 285,
    art: 'rings',
    desc: {
      th: 'GNOME Shell extension แสดงว่าใช้โควตา Claude ไปแล้วเท่าไร เป็นวงแหวนสองชั้นบน top bar: รอบ 5 ชั่วโมง และรอบรายสัปดาห์',
      en: 'A GNOME Shell extension that shows how much of your Claude plan limits you have used, as two rings in the top bar: the 5-hour session and the weekly limit.'
    },
    tags: ['GNOME Shell', 'JavaScript', 'Linux'],
    links: [
      { kind: 'repo', url: 'https://github.com/ArLiw317/claude-usage-indicator' }
    ]
  },
  {
    id: 'paperless-thai',
    name: 'Paperless-ngx Thai Support',
    type: 'selfhost',
    status: 'source',
    year: 2025,
    hue: 235,
    art: 'ocr',
    desc: {
      th: 'ชุด docker-compose สำหรับรัน Paperless-ngx ให้ OCR ภาษาไทยและอังกฤษได้ ใช้ PostgreSQL พร้อม Tika และ Gotenberg สำหรับไฟล์ Office',
      en: 'A docker-compose setup that runs Paperless-ngx with Thai and English OCR, on PostgreSQL, with Tika and Gotenberg for Office documents.'
    },
    tags: ['Docker', 'OCR', 'PostgreSQL'],
    links: [
      { kind: 'repo', url: 'https://github.com/ArLiw317/paperless-ngx_thai_support' }
    ]
  },
  {
    id: 'php-tutorial',
    name: 'PHP & Database Tutorial Code',
    type: 'learn',
    status: 'source',
    year: 2025,
    hue: 10,
    art: 'code',
    desc: {
      th: 'โค้ด PHP และ MySQL ที่ใช้ประกอบซีรีส์สอนบน YouTube ให้คนเรียน clone ไปลองทำตามได้ทีละตอน',
      en: 'The PHP and MySQL code behind a YouTube tutorial series, so learners can clone it and follow along lesson by lesson.'
    },
    tags: ['PHP', 'MySQL', 'YouTube'],
    links: [
      { kind: 'video', url: 'https://www.youtube.com/playlist?list=PLU-S4LkuO2xaxUBzlnSgB8FtBujsXWxVp' },
      { kind: 'repo', url: 'https://github.com/ArLiw317/test' }
    ]
  }
];
