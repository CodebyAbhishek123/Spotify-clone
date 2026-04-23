const musicModel = require('../models/music.model');
const albumModel = require('../models/album.model');
const { uploadFile}= require("../services/storage.services");
const jwt = require('jsonwebtoken');


// define your music  related controller functions here

async function createMusic(req, res) 
{
 
  

   // console.log('Token verified, role:', decoded.role);
 

  const { title}=req.body;
  const file =req.file;

  // Validate file
  if (!file) {
    return res.status(400).json({ message: "Music file is required" });
  }

  // Validate title
  if (!title || title.trim() === '') {
    return res.status(400).json({ message: "Title is required" });
  }

  // console.log('Uploading file...');
  let result;
  try {
    result = await uploadFile(file.buffer, file.mimetype);
    if (!result.url) {
      return res.status(500).json({ message: "Upload service returned invalid response" });
    }
  } catch (uploadErr) {
    console.error('ImageKit upload failed:', uploadErr.message);
    return res.status(500).json({ message: "Failed to upload music file" });
  }
  // console.log('Upload result:', result);

  const music = new musicModel({
    uri: result.url,
    title: title.trim(),
    artist: req.user.id,
  })
   
  // console.log('Saving music...');
  try {
    await music.save();
  } catch (dbErr) {
    console.error('Database save failed:', dbErr.message);
    return res.status(500).json({ message: "Failed to save music record" });
  }
  // console.log('Music saved');

  res.status(201).json({
    message: "Music created successfully",
    music:{
      id: music._id,
      uri: music.uri,
      title: music.title,
      artist: music.artist,
    }
  });
  }

  

//album related controllers
async function createAlbum(req, res){
  

    const { title }= req.body;

    // Validate title
    if (!title || title.trim() === '') {
      return res.status(400).json({ message: "Album title is required" });
    }

    const album = new albumModel({
      title,
      artist: req.user.id,
      musics: [], // Start with empty array
    });

    // Save the album
    try {
      await album.save();
    } catch (dbErr) {
      console.error('Database save failed:', dbErr.message);
      return res.status(500).json({ message: "Failed to save album record" });
    }

    res.status(201).json({
      message: "Album created successfully",
      album:{
        id: album._id,
        title: album.title,
        artist: album.artist,
        musics: album.musics,
      }
    });

  } 


async function getAllMusics(req, res){
  const musics = await musicModel.find().populate('artist');
  res.status(200).json({
    message: "musics fetched successfully",
    musics: musics
  })
}


async function getAllAlbums(req,res){
  const albums = await albumModel.find().select('title artist').populate('artist','username email').populate('musics');
  res.status(200).json({
    message: "albums fetched successfully",
    albums: albums
  })
}

async function getAlbumById(req, res) {
  const { albumId } = req.params;
  const album = await albumModel.findById(albumId).populate('artist', 'username email').populate('musics');

  if (!album) {
    return res.status(404).json({ message: 'Album not found' });
  }

  return res.status(200).json({
    message: 'album fetched successfully',
    album,
  });
}


module.exports={ createMusic, createAlbum, getAllMusics, getAllAlbums, getAlbumById };