const router = require("express").Router();
const upload = require("../middleware/upload.middleware");
const auth = require("../middleware/auth.middleware");
const { uploadImage } = require("../controllers/image.controller");

router.post("/upload", auth, upload.single("image"), uploadImage);

module.exports = router;
