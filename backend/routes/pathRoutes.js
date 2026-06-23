// import express from "express";
// import Post from "../models/Post.js";
// const router= express.Router();

// router.post('/create',async (req,res)=>{
//     const {text,image,user}=req.body;
//      if(!text && !image){
//    return res.json({
//       message:"Text or image is required"
//    });
// }
//     await Post.create({
//         text,
//         image,
//         user
//     })
   
//     res.json({
//         message:"Post created succesfully"
//     })
// })

// router.get('/feed',async(req,res)=>{
//     const posts= await Post.find();
//     res.json(posts);
// })


// router.put('/likes/:id',async(req,res)=>{
//     const id=req.params.id;
//     const post = await Post.findById(id);
//     if(!post){
//         res.json({
//             message:"Post not found"
//         })
//     }
//     post.likes=post.likes+1;
//     await post.save();
//     res.json({
//         message:"Like added successfully"
//     });
// })

// router.put('/comment/:id',async(req,res)=>{
//     const id=req.params.id;
//     const {user, comment}=req.body;
//     const post=await Post.findById(id);
//     if(!post){
//         return res.json({
//             message:"Post not found"
//         })
//     }
//     post.comments.push(comment);
//     await post.save();
//     res.json({
//         message:"comment added succesfully"
//     })
// })

// export default router;
import express from "express";
import Post from "../models/Post.js";
const router = express.Router();

router.post("/create", async (req, res) => {
  const { text, image, user } = req.body;

  if (!text && !image) {
    return res.status(400).json({ message: "Text or image is required" });
  }

  const post = await Post.create({ text, image, user });

  res.status(201).json(post);
});

router.get("/feed", async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  res.json(posts);
});

// Toggle like: if the user already liked it, unlike; otherwise like.
// This is the fix for "infinite likes from clicking repeatedly".
router.put("/likes/:id", async (req, res) => {
  const { id } = req.params;
  const { user } = req.body;

  if (!user) {
    return res.status(400).json({ message: "user is required to like a post" });
  }

  const post = await Post.findById(id);
  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  const alreadyLiked = post.likes.includes(user);
  if (alreadyLiked) {
    post.likes = post.likes.filter((u) => u !== user);
  } else {
    post.likes.push(user);
  }

  await post.save();
  res.status(200).json(post);
});

router.put("/comment/:id", async (req, res) => {
  const { id } = req.params;
  const { user, text } = req.body;

  if (!user || !text) {
    return res.status(400).json({ message: "user and text are required" });
  }

  const post = await Post.findById(id);
  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  post.comments.push({ user, text });
  await post.save();

  res.status(200).json(post);
});

export default router;