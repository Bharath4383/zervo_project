const sharp = require("sharp");
const path = require("path");
const fs = require("fs");

const uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload an image",
      });
    }

    const uploadDir = path.join(__dirname, "../uploads");

    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir);
    }

    const fileName = `${Date.now()}.jpg`;

    const outputPath = path.join(uploadDir, fileName);

    await sharp(req.file.buffer)
      .resize(800, 800, {
        fit: "inside",
      })
      .jpeg({
        quality: 80,
      })
      .toFile(outputPath);

    res.status(200).json({
      success: true,
      message: "Image uploaded successfully",
      file: fileName,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  uploadImage,
};