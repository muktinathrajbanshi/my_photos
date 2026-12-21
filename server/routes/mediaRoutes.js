import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

const mediaRouter = Router();

mediaRouter.use(requireAuth);

mediaRouter.post("/upload", upload);
