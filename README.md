# ArLiw317.github.io

หน้ารวมผลงานและโปรเจกต์ เปิดดูได้ที่ https://arliw317.github.io/

เป็น static site ล้วน ไม่มีขั้นตอน build: GitHub Pages เสิร์ฟไฟล์จาก branch `main` ตรงๆ

## ไฟล์

| ไฟล์ | หน้าที่ |
|---|---|
| `index.html` | โครงหน้าเว็บ |
| `projects.js` | **รายการโปรเจกต์ทั้งหมด** แก้ที่นี่เมื่อเพิ่มหรือแก้งาน |
| `assets/style.css` | หน้าตา สี และ theme สว่าง/มืด |
| `assets/app.js` | วาดการ์ด ปุ่ม filter สลับภาษา TH/EN และภาพปก SVG |

## ดูบนเครื่อง

```sh
python3 -m http.server 8000
```

แล้วเปิด http://localhost:8000

## เพิ่มโปรเจกต์ใหม่

1. เปิด `projects.js` แล้ว copy object หนึ่งก้อนไปวางต่อท้าย array
2. แก้ `id`, `name`, `desc` (ไทยและอังกฤษ), `tags`, `links` — คำอธิบายของแต่ละ field อยู่ที่หัวไฟล์
3. ภาพปก เลือกได้สองแบบ
   - ใช้ลาย SVG ที่มีอยู่: ตั้ง `art` เป็น `cards`, `ledger`, `rings`, `ocr` หรือ `code` แล้วเลือกสีด้วย `hue` (0–360)
   - ใช้ภาพจริง: วางไฟล์ไว้ที่ `assets/img/` แล้วใส่ `image: 'assets/img/ชื่อไฟล์.png'` (แนะนำอัตราส่วน 16:10)
4. ถ้าเป็นหมวดใหม่ ให้เพิ่มใน `TYPES` ที่ `assets/app.js`

## เผยแพร่

```sh
git add -A
git commit -m "อธิบายสิ่งที่แก้"
git push
```

หลัง push ประมาณ 1 นาที เว็บจริงจะอัปเดต
