const ImageKit = require("imagekit"); // ✅ correct package

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

async function uploadFile(fileBuffer, mimeType) {
  try {
    const base64Data = `data:${mimeType};base64,${fileBuffer.toString("base64")}`;

    const result = await imagekit.upload({
      file: base64Data,
      fileName: "music_" + Date.now(),
      folder: "spotify-music/musics",
    });

    return result;
  } catch (err) {
    console.error("Upload Error:", err);
    throw err;
  }
}


module.exports = {
  uploadFile,
};