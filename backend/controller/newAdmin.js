import { Admin } from "../model/admin.js";
import bcrypt from "bcrypt"
import { isConnectionToDbLost, logger } from "../utils.js";

export const NewAdmin = async (req, res) => {
  const ROUTE = "admin/new-admin"
  try {

    const { email, password } = req.body;
    if (isConnectionToDbLost(req, res, ROUTE)) return;


    const salt = await bcrypt.genSalt();
    const hashedpassword = await bcrypt.hash(password, salt);

    await Admin.create({
      email: email,
      password: hashedpassword,
    });

    return res.status(200).json({ message: "Admin successfully added", success: true });

  } catch (err) {
    logger(req.method, err.message, ROUTE)
    res.status(500).json({ message: "Failure to add user." });
  }
};
