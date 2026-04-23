const express = require('express');
const musicControllers = require('../controllers/music.controllers');
const authMiddleware = require('../middlewares/auth.middleware');
const multer = require('multer');

const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB max file size
 });

const router = express.Router();

// Middleware to handle any file upload and assign to req.file
const handleFileUpload = (req, res, next) => {
  if (req.files && req.files.length > 0) {
    req.file = req.files[0]; // Assign the first uploaded file to req.file
  }
  next();
};

router.post('/upload', authMiddleware.authArtist, upload.any(), handleFileUpload, musicControllers.createMusic);


router.post('/album',authMiddleware.authArtist, musicControllers.createAlbum);

router.get('/',authMiddleware.authUser, musicControllers.getAllMusics);

router.get('/albums', authMiddleware.authUser, musicControllers.getAllAlbums);

router.get('/album/:albumId', authMiddleware.authUser, musicControllers.getAlbumById);
router.get('/albums/:albumId', authMiddleware.authUser, musicControllers.getAlbumById);

module.exports = router;