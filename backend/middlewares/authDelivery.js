import jwt from "jsonwebtoken";

const authDelivery = async (req, res, next) => {
  const { deliveryToken } = req.cookies;
  if (!deliveryToken) {
    return res.status(401).json({ message: "Unauthorized", success: false });
  }
  try {
    const decoded = jwt.verify(deliveryToken, process.env.JWT_SECRET);
    if (!decoded.deliveryBoyId) {
      return res.status(403).json({ message: "Forbidden", success: false });
    }
    req.deliveryBoy = decoded.deliveryBoyId;
    next();
  } catch (error) {
    console.error("Error in authDelivery middleware:", error);
    return res.status(401).json({ message: "Invalid token", success: false });
  }
};

export default authDelivery;
