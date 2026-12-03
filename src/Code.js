/**
 * Code.js — โค้ดฝั่งเซิร์ฟเวอร์ (ทำงานบน Google)
 *
 * - doGet(): ทำงานเมื่อมีคนเปิดลิงก์เว็บแอป ส่งหน้าเว็บจากไฟล์ Index.html กลับไป
 * - getServerTime(): หน้าเว็บเรียกฟังก์ชันนี้เมื่อกดปุ่ม
 *   คืนวันที่และเวลาปัจจุบันตามเขตเวลากรุงเทพฯ (Asia/Bangkok) เป็นข้อความ
 */

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Hello Web App')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function getServerTime() {
  return Utilities.formatDate(new Date(), 'Asia/Bangkok', 'dd/MM/yyyy HH:mm:ss') + ' (เวลากรุงเทพฯ)';
}
