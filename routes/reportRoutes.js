import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

import {
    createReport,
    getMyReports
} from "../controllers/reportController.js";

const router = express.Router();

// ===============================
// GET CURRENT FILE LOCATION
// ===============================

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// server/uploads
const uploadDir = path.join(__dirname, "../uploads");

// Create uploads folder automatically
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
    console.log("📁 Uploads folder created:", uploadDir);
}

// ===============================
// MULTER STORAGE
// ===============================

const storage = multer.diskStorage({

    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },

    filename: (req, file, cb) => {

        const extension = path.extname(file.originalname);

        const filename =
            Date.now() +
            "-" +
            file.fieldname +
            extension;

        cb(null, filename);
    }

});

// ===============================
// MULTER
// ===============================

const upload = multer({
    storage: storage
});

// ===============================
// CREATE REPORT
// ===============================

router.post(
    "/create",
    upload.fields([
        {
            name: "image",
            maxCount: 1
        },
        {
            name: "video",
            maxCount: 1
        }
    ]),
    createReport
);

// ===============================
// GET USER REPORTS
// ===============================

router.get(
    "/user/:userId",
    getMyReports
);

export default router;