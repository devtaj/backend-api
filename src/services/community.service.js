import Community from "../models/Community.js";
import bcrypt from "bcrypt";
import uploadFile from "../utils/fileUploader.js";

const register = async (data, files) => {
  const existing = await Community.findOne({ email: data.email });
  if (existing) throw new Error("Email already taken.");

  const hashedPassword = bcrypt.hashSync(data.password, bcrypt.genSaltSync(10));

  let profileImageUrl;
  if (files?.profileImage?.[0]) {
    const uploaded = await uploadFile([files.profileImage[0]]);
    profileImageUrl = uploaded[0].url;
  }

  const { fullName, email, phone, location } = data;

  const member = await Community.create({
    fullName,
    email,
    phone,
    location,
    password: hashedPassword,
    profileImageUrl,
  });

  return member;
};

const login = async (data) => {
  const member = await Community.findOne({ email: data.email });
  if (!member) throw new Error("Invalid credentials.");

  const isMatch = bcrypt.compareSync(data.password, member.password);
  if (!isMatch) throw new Error("Invalid credentials.");

  return member;
};

const getAll = async () => Community.find().select("-password");

const getCounts = async () => Community.countDocuments();

const getOne = async (id) => {
  const member = await Community.findById(id)
    .select("-password")
    .populate("followers", "fullName profileImageUrl")
    .populate("following", "fullName profileImageUrl");
  if (!member) throw new Error("Member not found.");
  return member;
};

const toggleFollow = async (targetId, requesterId) => {
  if (targetId.toString() === requesterId.toString())
    throw new Error("You cannot follow yourself.");

  const target = await Community.findById(targetId);
  const requester = await Community.findById(requesterId);
  if (!target || !requester) throw new Error("Member not found.");

  const alreadyFollowing = requester.following.includes(targetId);

  if (alreadyFollowing) {
    await Community.findByIdAndUpdate(requesterId, { $pull: { following: targetId } });
    await Community.findByIdAndUpdate(targetId, { $pull: { followers: requesterId } });
    return { following: false };
  } else {
    await Community.findByIdAndUpdate(requesterId, { $addToSet: { following: targetId } });
    await Community.findByIdAndUpdate(targetId, { $addToSet: { followers: requesterId } });
    return { following: true };
  }
};

const updateImage = async (id, file) => {
  if (!file) throw new Error("No image provided.");
  const uploaded = await uploadFile([file]);
  const member = await Community.findByIdAndUpdate(
    id,
    { profileImageUrl: uploaded[0].url },
    { new: true }
  ).select("-password");
  if (!member) throw new Error("Member not found.");
  return member;
};

const update = async (id, data) => {
  const member = await Community.findByIdAndUpdate(id, data, { new: true }).select("-password");
  if (!member) throw new Error("Member not found.");
  return member;
};

const remove = async (id) => {
  const member = await Community.findByIdAndDelete(id);
  if (!member) throw new Error("Member not found.");
  return member;
};

export default { register, login, getAll, getOne, getCounts, toggleFollow, update, updateImage, remove };
