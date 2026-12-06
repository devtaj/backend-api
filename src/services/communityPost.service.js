import CommunityPost from "../models/CommunityPost.js";
import uploadFile from "../utils/fileUploader.js";
import uploadVideo from "../utils/videoUploader.js";
import mongoose from "mongoose";

const createPost = async (data, files, authorId) => {
  const { type, caption } = data;

  if (!type) throw new Error("type is required.");

  let mediaUrls = [];

  if (type === "photo" && files?.length) {
    const uploaded = await uploadFile(files);
    mediaUrls = uploaded.map((f) => f.url);
  }

  if (type === "video" && files?.length) {
    const uploaded = await uploadVideo(files);
    mediaUrls = uploaded.map((f) => f.url);
  }

  if ((type === "photo" || type === "video") && !mediaUrls.length) {
    throw new Error(`At least one file is required for a ${type} post.`);
  }

  const post = await CommunityPost.create({
    author: new mongoose.Types.ObjectId(authorId),
    type,
    caption,
    mediaUrls,
  });

  return await CommunityPost.findById(post._id).populate("author", "fullName profileImageUrl");
};

const getAllPosts = async () =>
  CommunityPost.find({ isActive: true })
    .populate("author", "fullName profileImageUrl")
    .populate("comments.author", "fullName profileImageUrl")
    .sort({ createdAt: -1 });

const getPostById = async (id) => {
  const post = await CommunityPost.findById(id)
    .populate("author", "fullName profileImageUrl")
    .populate("comments.author", "fullName profileImageUrl");
  if (!post) throw new Error("Post not found.");
  return post;
};

const getPostsByUser = async (userId) =>
  CommunityPost.find({ author: userId, isActive: true })
    .populate("author", "fullName profileImageUrl")
    .populate("comments.author", "fullName profileImageUrl")
    .sort({ createdAt: -1 });

const updatePost = async (id, authorId, data) => {
  const post = await CommunityPost.findOneAndUpdate(
    { _id: id, author: authorId },
    { caption: data.caption },
    { new: true }
  );
  if (!post) throw new Error("Post not found or unauthorized.");
  return post;
};

const deletePost = async (id, authorId) => {
  const post = await CommunityPost.findOneAndDelete({ _id: id, author: authorId });
  if (!post) throw new Error("Post not found or unauthorized.");
  return post;
};

const toggleLike = async (postId, userId) => {
  const post = await CommunityPost.findById(postId);
  if (!post) throw new Error("Post not found.");

  const alreadyLiked = post.likes.includes(userId);
  if (alreadyLiked) {
    post.likes.pull(userId);
  } else {
    post.likes.push(userId);
  }

  await post.save();
  return { liked: !alreadyLiked, totalLikes: post.likes.length };
};

const addComment = async (postId, userId, text) => {
  const post = await CommunityPost.findByIdAndUpdate(
    postId,
    { $push: { comments: { author: userId, text } } },
    { new: true }
  ).populate("comments.author", "fullName profileImageUrl");
  if (!post) throw new Error("Post not found.");
  return post.comments.at(-1);
};

const deleteComment = async (postId, commentId, userId) => {
  const post = await CommunityPost.findOneAndUpdate(
    { _id: postId, "comments._id": commentId, "comments.author": userId },
    { $pull: { comments: { _id: commentId } } },
    { new: true }
  );
  if (!post) throw new Error("Comment not found or unauthorized.");
  return post;
};

export default { createPost, getAllPosts, getPostsByUser, getPostById, updatePost, deletePost, toggleLike, addComment, deleteComment };
