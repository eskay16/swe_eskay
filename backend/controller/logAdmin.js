import jwt from "jsonwebtoken";
import { Admin } from "../model/admin.js";

const JWT_SECRET = process.env.JWT_SECRET;

export const loginAdmin = async (req, res) => {

try {
      const { email, password } = req.body;

      const adminUser = await Admin.findOne({email: email});
      if(!adminUser){
        return res.status(404).json({message: "Admin not found"});
      }
      if (password !== adminUser.password) {
       return res.json({ message: "Incorrect email or passowrd" });
    }
    const token = jwt.sign({ email: adminUser.email, user_id: adminUser._id.toString()  }, JWT_SECRET,)
    return res.status(200).cookie(
      "bj",
      token,
      {
        httpOnly: true,
        maxAge: 1000 * 60 * 60
      }
    ).json({ message: "Welcome ", success: true });

} catch (err) {
    console.log("something went wrong ",err.message);
    return res.status(400).json({error: "Internal server error"});
}   
  }