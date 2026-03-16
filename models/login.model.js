/**
 * Viloyatlar va ularning maxsus admin parollari ro'yxati.
 * Parollarni xohishingizga ko'ra o'zgartirishingiz mumkin.
 */
const regionsData = {
  "toshkent_shahar": "toshkent_admin_2024",
  "toshkent_viloyati": "tosh_vil_admin_777",
  "andijon": "andijon_admin_123",
  "fargona": "fargona_admin_555",
  "namangan": "namangan_admin_123", // Siz aytgan namangan_admin_123 paroli
  "sirdaryo": "sirdaryo_admin_01",
  "jizzax": "jizzax_admin_25",    
  "samarqand": "samarqand_admin_08",
  "qashqadaryo": "qashqadaryo_admin_70",
  "surxondaryo": "surxondaryo_admin_75",
  "navoiy": "navoiy_admin_99",
  "buxoro": "buxoro_admin_80",
  "xorazm": "xorazm_admin_90",
  "qoraqalpogiston": "qoraqalpoq_admin_01"
};

/**
* Viloyat nomi bo'yicha tegishli parolni qaytaruvchi funksiya
* @param {string} region - Foydalanuvchi kiritgan viloyat nomi
* @returns {string|null} - Topilgan parol yoki null
*/
const getPasswordByRegion = (region) => {
  if (!region) return null;

  // Kiritilgan nomni kichik harflarga o'tkazamiz va bo'shliqlarni olib tashlaymiz
  // Bu foydalanuvchi "Namangan" yoki "namangan" deb yozganda ham bir xil ishlashi uchun
  const normalizedRegion = region.toLowerCase().trim();
  
  return regionsData[normalizedRegion] || null;
};

module.exports = { 
  getPasswordByRegion,
  regionsData // Agar barcha ro'yxat kerak bo'lsa
};
