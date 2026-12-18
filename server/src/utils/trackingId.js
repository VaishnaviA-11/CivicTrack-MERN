import crypto from "crypto";

export function makeTrackingId() {
  const year = new Date().getFullYear();
  const suffix = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `CT-${year}-${suffix}`;
}
