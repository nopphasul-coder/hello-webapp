# Hello Web App

- โปรเจกต์นี้คือ Google Apps Script web app ที่จัดการด้วย clasp
- โค้ดทั้งหมดอยู่ในโฟลเดอร์ `src` (ตั้งค่าไว้ใน `.clasp.json` เป็น `rootDir`) แก้ไฟล์ใน `src` เท่านั้น
- ห้ามใส่รหัสผ่าน คีย์ โทเคน หรืออีเมลจริงลงในโค้ดหรือไฟล์ใดๆ ให้เก็บค่าลับใน Script Properties
  แล้วอ่านด้วย `PropertiesService.getScriptProperties()`
- ก่อนเปลี่ยนค่า access (เช่น `webapp.access`, `webapp.executeAs`) ใน `src/appsscript.json`
  ต้องอธิบายผลที่จะเกิดกับเจ้าของโปรเจกต์ก่อนทุกครั้ง
- หลังแก้โค้ด เจ้าของโปรเจกต์ต้อง `git pull` แล้ว `clasp push` บนเครื่องของตนเอง
- ตอบเป็นภาษาไทยที่เข้าใจง่าย ไม่ใช้ศัพท์เทคนิคเกินจำเป็น
