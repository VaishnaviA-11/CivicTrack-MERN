import Complaint from "../models/Complaint.js";
import { makeTrackingId } from "../utils/trackingId.js";

const categories = ["Roads", "Water", "Electricity", "Garbage", "Drainage", "Other"];

export async function createComplaint(req, res) {
  const { title, category, location, description } = req.body;
  if (!title?.trim() || !category || !location?.trim() || !description?.trim()) {
    return res.status(400).json({ message: "Title, category, location and description are required" });
  }
  if (!categories.includes(category)) return res.status(400).json({ message: "Choose a valid category" });
  const complaint = await Complaint.create({
    trackingId: makeTrackingId(), title: title.trim(), category,
    location: location.trim(), description: description.trim(),
    imageUrl: req.file ? `/uploads/${req.file.filename}` : "", user: req.user._id
  });
  res.status(201).json({ message: "Complaint submitted successfully", complaint });
}

export async function getMyComplaints(req, res) {
  const complaints = await Complaint.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ complaints });
}


export async function trackComplaint(req, res) {
  const complaint = await Complaint.findOne({
    trackingId: req.params.trackingId
  });

  if (!complaint) {
    return res.status(404).json({ message: "Complaint not found" });
  }

  res.json({ complaint });
}

