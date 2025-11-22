import { Router } from "express";
import { getPosts, createPost,upload } from "../controllers/postController.js";

let router = Router();

router.get("/list", getPosts );
router.post("/create",upload.single("image"),createPost);


export default router;