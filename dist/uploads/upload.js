import express, { Router } from "express";
import multer from "multer";
import path from "path";
const app = express();
const __dirname = path.resolve();
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(__dirname, "/uploads"));
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
        const extname = path.extname(file.originalname);
        cb(null, file.fieldname + "_" + Date.now() + extname);
    },
});
const fileFilter = (req, file, cb) => {
    const filetypes = /jpe?g|png|webp|svg/;
    const mimetypes = /image\/jpe?g|image\/png|image\/webp|image\/svg\+xml/;
    const extname = path.extname(file.originalname);
    const mimetype = file.mimetype;
    if (filetypes.test(extname) && mimetypes.test(mimetype)) {
        cb(null, true);
    }
    else {
        cb(new Error("failure"), false);
    }
};
const upload = multer({ storage, fileFilter });
const uploadSingleFile = upload.single("image");
const uploadMany = upload.array("image");
const router = Router();
router.post("/uploads", (req, res) => {
    uploadSingleFile(req, res, (error) => {
        if (error) {
            res.status(400).json({ msg: "failed to upload" });
        }
        else if (req.file) {
            res.status(200).json({ success: true, message: "uploaded successfully" });
        }
        else {
            res.status(400).json({ msg: "image not found" });
        }
    });
});
router.post("/multiple", (req, res) => {
    uploadMany(req, res, (error) => {
        if (error) {
            res.status(400).json({ msg: "failed to upload" });
        }
        else if (req.files) {
            res.status(200).json({ success: true, message: "uploaded successfully" });
        }
        else {
            res.status(400).json({ msg: "image not found" });
        }
    });
});
export default router;
