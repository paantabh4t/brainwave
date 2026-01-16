const Image = require("../models/Image");
const Threat = require("../models/Threat");
const { runInference } = require("../services/inference.service");

exports.uploadImage = async (req, res) => {
  const image = await Image.create({
    filename: req.file.filename,
    uploadedBy: req.user.id,
  });

  const detections = await runInference(req.file.path);

  for (let d of detections) {
    await Threat.create({ ...d, imageId: image._id });
  }

  res.json({ message: "Image processed", imageId: image._id });
};
