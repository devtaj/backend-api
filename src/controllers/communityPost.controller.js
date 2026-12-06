import communityPostService from "../services/communityPost.service.js";

const createPost = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILES:", req.files);
    console.log("USER:", req.user);
    const post = await communityPostService.createPost(req.body, req.files, req.user._id);
    return res.status(201).json({ success: true, message: "Post created successfully.", data: post });
  } catch (error) {
    console.log("CREATE POST ERROR:", error);
    return res.status(400).json({ success: false, message: error.message });
  }
};

const getAllPosts = async (req, res) => {
  try {
    const posts = await communityPostService.getAllPosts();
    return res.status(200).json({ success: true, data: posts });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getPostById = async (req, res) => {
  try {
    const post = await communityPostService.getPostById(req.params.id);
    return res.status(200).json({ success: true, data: post });
  } catch (error) {
    return res.status(404).json({ success: false, message: error.message });
  }
};

const getPostsByUser = async (req, res) => {
  try {
    const posts = await communityPostService.getPostsByUser(req.params.userId);
    return res.status(200).json({ success: true, data: posts });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const updatePost = async (req, res) => {
  try {
    const post = await communityPostService.updatePost(req.params.id, req.user._id, req.body);
    return res.status(200).json({ success: true, message: "Post updated successfully.", data: post });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

const deletePost = async (req, res) => {
  try {
    await communityPostService.deletePost(req.params.id, req.user._id);
    return res.status(200).json({ success: true, message: "Post deleted successfully." });
  } catch (error) {
    return res.status(404).json({ success: false, message: error.message });
  }
};

const toggleLike = async (req, res) => {
  try {
    const result = await communityPostService.toggleLike(req.params.id, req.user._id);
    return res.status(200).json({ success: true, data: result });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

const addComment = async (req, res) => {
  try {
    const comment = await communityPostService.addComment(req.params.id, req.user._id, req.body.text);
    return res.status(201).json({ success: true, message: "Comment added.", data: comment });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

const deleteComment = async (req, res) => {
  try {
    await communityPostService.deleteComment(req.params.postId, req.params.commentId, req.user._id);
    return res.status(200).json({ success: true, message: "Comment deleted." });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

export default { createPost, getAllPosts, getPostsByUser, getPostById, updatePost, deletePost, toggleLike, addComment, deleteComment };
