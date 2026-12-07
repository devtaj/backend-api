import communityService from "../services/community.service.js";
import jwt from "../utils/jwt.js";

const register = async (req, res) => {
  try {
    const member = await communityService.register(req.body, req.files);
    return res.status(201).json({ success: true, message: "Registration successful.", data: member });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

const login = async (req, res) => {
  try {
    const member = await communityService.login(req.body);

    const token = jwt.createToken({
      _id: member._id,
      fullName: member.fullName,
      email: member.email,
    });

    res.cookie("authToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      data: { _id: member._id, fullName: member.fullName, email: member.email, profileImageUrl: member.profileImageUrl },
    });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

const getCounts = async (req, res) => {
  try {
    const count = await communityService.getCounts();
    return res.status(200).json({ success: true, data: { members: count } });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getAll = async (req, res) => {
  try {
    const members = await communityService.getAll();
    return res.status(200).json({ success: true, data: members });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getOne = async (req, res) => {
  try {
    const member = await communityService.getOne(req.params.id);
    return res.status(200).json({ success: true, data: member });
  } catch (error) {
    return res.status(404).json({ success: false, message: error.message });
  }
};

const update = async (req, res) => {
  try {
    const member = await communityService.update(req.params.id, req.body);
    return res.status(200).json({ success: true, message: "Updated successfully.", data: member });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

const updateImage = async (req, res) => {
  try {
    const member = await communityService.updateImage(req.user._id, req.file);
    return res.status(200).json({ success: true, message: "Profile image updated successfully.", data: member });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

const toggleFollow = async (req, res) => {
  try {
    const result = await communityService.toggleFollow(req.params.id, req.user._id);
    return res.status(200).json({ success: true, data: result });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

const remove = async (req, res) => {
  try {
    await communityService.remove(req.params.id);
    return res.status(200).json({ success: true, message: "Member deleted successfully." });
  } catch (error) {
    return res.status(404).json({ success: false, message: error.message });
  }
};

export default { register, login, getAll, getOne, getCounts, update, updateImage, toggleFollow, remove };
