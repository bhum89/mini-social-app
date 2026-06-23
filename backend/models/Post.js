// import mongoose from "mongoose";

// const PostSchema= new mongoose.Schema({
//     text:String,
//     image:String,
//     likes:{type:Number,default:0},
//     comments:{type:Array,default:[]},
//     user:String
// })

// const Post= mongoose.model("Post",PostSchema);
// export default Post;
import mongoose from "mongoose";

const CommentSchema = new mongoose.Schema(
  {
    user: { type: String, required: true },
    text: { type: String, required: true },
  },
  { timestamps: true }
);

const PostSchema = new mongoose.Schema(
  {
    text: String,
    image: String,
    user: String,
    // Store WHO liked the post, not just a count.
    // This lets us prevent duplicate likes and lets the frontend show
    // "liked by current user" state. Count is just likes.length.
    likes: { type: [String], default: [] },
    comments: { type: [CommentSchema], default: [] },
  },
  { timestamps: true }
);

const Post = mongoose.model("Post", PostSchema);
export default Post;