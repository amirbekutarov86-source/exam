// Hozircha faqat console.log orqali email yuborishni ko‘rsatamiz
export const sendEmail = async (to, subject, message) => {
  console.log(`
   Email yuborildi:
  --------------------------
  Qabul qiluvchi: ${to}
  Mavzu: ${subject}
  Xabar: ${message}
  --------------------------
  `);
};
