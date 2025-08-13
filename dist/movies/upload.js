"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const __dirname = path_1.default.resolve();
const storage = multer_1.default.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path_1.default.join(__dirname, "/uploads"));
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
        const extname = path_1.default.extname(file.originalname);
        cb(null, file.fieldname + "_" + Date.now() + extname);
    },
});
const fileFilter = (req, file, cb) => {
    const filetypes = /jpe?g|png|webp|svg/;
    const mimetypes = /images\/jpe?g|images\/png|images\/webp|images\/svg + xml/;
    const extname = path_1.default.extname(file.originalname);
    const mimetype = file.mimetype;
    if (filetypes.test(extname) && mimetypes.test(mimetype)) {
        cb(null, true);
    }
    else {
        cb(new Error("failure"), false);
    }
};
const upload = (0, multer_1.default)({ storage, fileFilter });
const uploadSingleFile = upload.single("image");
const router = (0, express_1.Router)();
router.post("uploads", (req, res) => {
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
exports.default = router;
