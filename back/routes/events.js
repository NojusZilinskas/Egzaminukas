import express from "express";
import multer from "multer";
import { getEvents, addEvent } from "../controllers/eventscontroller.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});

const upload = multer({ storage });

router.get("/", getEvents);
router.post("/", upload.single("image"), addEvent);

export default router;
