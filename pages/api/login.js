import logger from "../../utils/logger.js";

export default function handler(req, res) {
  if (req.method === "POST") {
    const { email, password } = req.body;

    // Log user login attempt
    logger.info(`Login attempt: ${email}`);

    if (email === "demo@amplify.com" && password === "12345") {
      logger.info(`✅ User ${email} logged in successfully`);
      res.status(200).json({ message: `Welcome ${email}` });
    } else {
      logger.warn(`❌ Failed login for ${email}`);
      res.status(401).json({ message: "Invalid credentials" });
    }
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
}
