import Complaint from "../models/Complaint.js";

export async function getDashboard(req, res) {
  const [total, pending, inProgress, resolved] = await Promise.all([
    Complaint.countDocuments(),
    Complaint.countDocuments({ status: "Pending" }),
    Complaint.countDocuments({ status: "In Progress" }),
    Complaint.countDocuments({ status: "Resolved" })
  ]);
  res.json({ stats: { total, pending, inProgress, resolved } });
}

export async function getComplaints(req, res) {
  const { status, category, q } = req.query;
  const filter = {};
  if (["Pending", "In Progress", "Resolved"].includes(status)) filter.status = status;
  if (["Roads", "Water", "Electricity", "Garbage", "Drainage", "Other"].includes(category)) filter.category = category;
  if (q?.trim()) {
    const safe = q.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    filter.$or = [{ trackingId: new RegExp(safe, "i") }, { title: new RegExp(safe, "i") }, { location: new RegExp(safe, "i") }];
  }
  const complaints = await Complaint.find(filter).populate("user", "name email").sort({ createdAt: -1 });
  res.json({ complaints });
}

export async function updateComplaintStatus(req, res) {
  const { status, resolutionNote = "" } = req.body;
  if (!["Pending", "In Progress", "Resolved"].includes(status)) return res.status(400).json({ message: "Invalid complaint status" });
  if (typeof resolutionNote !== "string" || resolutionNote.length > 1000) return res.status(400).json({ message: "Resolution note must be 1000 characters or fewer" });
  const complaint = await Complaint.findByIdAndUpdate(
    req.params.id, { status, resolutionNote: resolutionNote.trim() }, { new: true, runValidators: true }
  ).populate("user", "name email");
  if (!complaint) return res.status(404).json({ message: "Complaint not found" });
  res.json({ message: "Complaint updated", complaint });
}
