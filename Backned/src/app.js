const express = require('express');
const multer = require('multer');
const uploadFile = require('./services/storage.service');
const postModel = require('./models/post.model');
const cors = require('cors');


const app = express();

app.use(cors());


app.use(express.json());

const upload = multer({ storage: multer.memoryStorage() });


app.post('/create-post', upload.single("image"), async (req, res) => {
    try {
        console.log(req.body);
        console.log(req.file);

        if (!req.file) {
            return res.status(400).json({
                message: "Image file is required"
            });
        }

        if (!req.body.caption) {
            return res.status(400).json({
                message: "Caption is required"
            });
        }

        const result = await uploadFile(req.file.buffer);

        const post = await postModel.create({
            image: result.url,
            caption: req.body.caption
        });

        res.status(201).json({
            message: "Post created successfully",
            post
        });
    } catch (error) {
        console.error("Error creating post:", error);
        res.status(500).json({
            message: "Error creating post",
            error: error.message
        });
    }
});

app.get('/posts', async (req, res) => {
    try {
        const posts = await postModel.find();
        res.status(200).json(posts);
    } catch (error) {
        console.error("Error fetching posts:", error);
        res.status(500).json({
            message: "Error fetching posts",
            error: error.message
        });
    }
});

app.delete('/delete-post', async (req, res) => {
    try {
        const { caption } = req.body;

        if (!caption) {
            return res.status(400).json({
                message: "Caption is required"
            });
        }

        const post = await postModel.findOneAndDelete({ caption });

        if (!post) {
            return res.status(404).json({
                message: "Post with this caption not found"
            });
        }

        res.status(200).json({
            message: "Post deleted successfully",
            post
        });
    } catch (error) {
        console.error("Error deleting post:", error);
        res.status(500).json({
            message: "Error deleting post",
            error: error.message
        });
    }
});

module.exports = app;