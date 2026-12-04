import Community from "../models/Community.js";
import bcrypt from "bcrypt";
import uploadFile from "../utils/fileUploader.js";

const register = async (data, files) => {
  const existing = await Community.findOne({
    $or: [{ email: data.email }, { username: data.username }],
  });
  if (existing) throw new Error("Email or username already taken.");

  const hashedPassword = bcrypt.hashSync(data.password, bcrypt.genSaltSync(10));

  let profileImageUrl, coverImageUrl;
  if (files?.profileImage?.[0]) {
    const uploaded = await uploadFile([files.profileImage[0]]);
    profileImageUrl = uploaded[0].url;
  }
  if (files?.coverImage?.[0]) {
    const uploaded = await uploadFile([files.coverImage[0]]);
    coverImageUrl = uploaded[0].url;
  }

  const member = await Community.create({
    ...data,
    password: hashedPassword,
    profileImageUrl,
    coverImageUrl,
  });

  return member;
};

const getAll = async () => Community.find().select("-password");

const getOne = async (id) => {
  const member = await Community.findById(id).select("-password");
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

export default { register, getAll, getOne, update, remove };
