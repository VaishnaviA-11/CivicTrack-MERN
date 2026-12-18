import User from "../models/User.js";

export default async function seedAdmin() {
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    console.warn("Admin seed skipped: set ADMIN_EMAIL and ADMIN_PASSWORD in server/.env");
    return;
  }
  const existing = await User.findOne({ email: ADMIN_EMAIL.toLowerCase() });
  if (!existing) {
    await User.create({ name: ADMIN_NAME || "CivicTrack Admin", email: ADMIN_EMAIL, password: ADMIN_PASSWORD, role: "admin" });
    console.log(`Admin account created for ${ADMIN_EMAIL}`);
  }
}
