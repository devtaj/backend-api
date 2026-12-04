import communityService from "../services/community.service.js";

const register = async (req, res) => {
  try {
    const member = await communityService.register(req.body, req.files);
    return res.status(201).json({ success: true, message: "Registration successful.", data: member });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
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

const remove = async (req, res) => {
  try {
    await communityService.remove(req.params.id);
    return res.status(200).json({ success: true, message: "Member deleted successfully." });
  } catch (error) {
    return res.status(404).json({ success: false, message: error.message });
  }
};

export default { register, getAll, getOne, update, remove };
