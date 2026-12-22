import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import { uploadMedia } from "../controllers/mediaController.js";

const mediaRouter = Router();

mediaRouter.use(requireAuth);

mediaRouter.post("/upload", upload.array("media", 20), uploadMedia);
mediaRouter.get("/upload", upload.array("media", 20), uploadMedia);
