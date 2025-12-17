import jwt from "jsonwebtoken";
import bcrypt from "bcrypt"
import { Admin } from "../model/admin.js";
import { errorHandler, isConnectionToDbLost } from "../utils.js";

const JWT_SECRET = process.env.JWT_SECRET;

export const loginAdmin = async (req, res) => {

  const ROUTE = "admin/log_admin"
  try {
    const { email, password } = req.body;

    if (isConnectionToDbLost(req, res, ROUTE)) return;

    const adminUser = await Admin.findOne({ email: email });

    if (!adminUser) {
      return res.status(404).json({ message: "Admin not found" });
    }

    const doesPasswordMatch = await bcrypt.compare(password, adminUser.password)

    if (!doesPasswordMatch) throw new Error("Incorrect email or passowrd");


    const token = jwt.sign({ email: adminUser.email, user_id: adminUser._id.toString() }, JWT_SECRET,)
    return res.status(200).cookie(
      "bj",
      token,
      {
        httpOnly: true,
        maxAge: 1000 * 60 * 60
      }
    ).json({ message: "Welcome ", success: true });

  } catch (err) {
    errorHandler(req, res, err, ROUTE)
  }
}
