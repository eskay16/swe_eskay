import { Admin } from "../model/admin.js";


export const NewAdmin = async (req, res) => {
  const { email, password } = req.body;

  try {
    const newAdmin = await Admin.create({
      email: email,
      password: password,
    });
    newAdmin.save();

    if (newAdmin["_id"]) {
      return res.status(200).json({ message: "Admin successfully added", success: true });
    }

    res.status(500).json({ message: "Failure to add user." });
  } catch (err) {
    console.log("=>newAdmin path: ", err.message);
    res.status(500).json({ message: "something wrong" });
  }
};
