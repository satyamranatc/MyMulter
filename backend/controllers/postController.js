import PostModel from "../models/postModel.js";
import multer from "multer";

// MULTER STORAGE
let storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './uploads');
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

// MULTER MIDDLEWARE
export const upload = multer({ storage: storage });


// GET POSTS
export const getPosts = async (req, res) => {
    try {
        const posts = await PostModel.find();
        res.json({ posts });
    } catch (error) {
        console.error("Error fetching posts:", error);
        res.status(500).json({ error: "Failed to fetch posts" });
    }
};


// CREATE POST
export const createPost = async (req, res) => {
    try {
        const post = new PostModel({
            title: req.body.title,
            description: req.body.description,
            image: req.file ? "/uploads/" + req.file.filename : null
        });

        await post.save();
        res.status(201).json({ message: "Post created successfully", post });

    } catch (error) {
        console.error("Error creating post:", error);
        res.status(500).json({ error: "Failed to create post" });
    }
};
