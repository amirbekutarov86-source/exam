const multer = require('multer');
const path = require('path');

// Fayllar qayerga saqlanishini belgilayman
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads'); // Fayllar "uploads" papkasiga tushadi
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

// Ruxsat berilgan fayl turlari (rasm, pdf, audio)
const fileFilter = (req, file, cb) => {
  const allowed = /jpeg|jpg|png|pdf|mp3|wav/;
  const ext = allowed.test(path.extname(file.originalname).toLowerCase());
  const mime = allowed.test(file.mimetype);

  if (ext && mime) {
    cb(null, true);
  } else {
    cb(new Error('Faqat ruxsat berilgan fayl turlari yuklanadi! (jpg, png, pdf, mp3, wav)'));
  }
};

// Multer sozlamalari
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 50 * 1024 * 1024 } 
});

module.exports = upload;
