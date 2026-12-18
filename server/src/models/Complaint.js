import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema({
  trackingId: { type: String, required: true, unique: true },
  title: { type: String, required: true, trim: true, maxlength: 100 },
  category: { type: String, required: true, enum: ["Roads", "Water", "Electricity", "Garbage", "Drainage", "Other"] },
  location: { type: String, required: true, trim: true, maxlength: 160 },
  description: { type: String, required: true, trim: true, maxlength: 1500 },
  imageUrl: { type: String, default: "" },
  status: { type: String, enum: ["Pending", "In Progress", "Resolved"], default: "Pending" },
  resolutionNote: { type: String, default: "", maxlength: 1000 },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

export default mongoose.model("Complaint", complaintSchema);
