import { logEvent } from "../../utils/logger";

export default function handler(req, res) {
  if (req.method === "POST") {
    const { email, password } = req.body;

    // Simulate validation
    if (email === "admin@gmail.com" && password === "admin123") {
      logEvent("LOGIN_SUCCESS", { user: email });
      res.status(200).json({ success: true, message: "Login successful" });
    } else {
      logEvent("LOGIN_FAILED", { user: email });
      res.status(401).json({ success: false, message: "Invalid credentials" });
    }
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
}
