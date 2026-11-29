import express from "express";
import multer from "multer";
import fs from "fs";

import {
  registerVolunteer,
  loginVolunteer,
  updateVolunteer
} from "../controllers/volunteerController.js";

const router = express.Router();


// =========================
// Create Upload Folder
// =========================

const uploadPath = "uploads/volunteers";

if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, {
    recursive: true
  });
}


// =========================
// Multer Storage
// =========================

const storage = multer.diskStorage({

  destination: (req, file, cb) => {
    cb(null, uploadPath);
  },

  filename: (req, file, cb) => {

    const uniqueName =
      Date.now() +
      "-" +
      file.originalname.replace(/\s+/g, "-");

    cb(null, uniqueName);
  }

});


const upload = multer({
  storage: storage,

  limits: {
    fileSize: 5 * 1024 * 1024
  },

  fileFilter: (req, file, cb) => {

    if (
      file.mimetype.startsWith("image/")
    ) {
      cb(null, true);
    } else {
      cb(
        new Error("Only image files are allowed")
      );
    }

  }
});


// =========================
// Routes
// =========================

router.post(
  "/register",
  upload.single("photo"),
  registerVolunteer
);

router.post(
  "/login",
  loginVolunteer
);

router.put(
  "/:id",
  upload.single("photo"),
  updateVolunteer
);

export default router;