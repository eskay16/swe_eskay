import { Admin } from "../model/admin.js";
import bcrypt from 'bcrypt';
import { errorHandler, isConnectionToDbLost, logger } from "../utils.js";

export const Addadmin = async (req, res) => {
  const ROUTE = "admin/get-admin"
  logger(req.method, "", ROUTE)
  try {
    if (isConnectionToDbLost(req, res, ROUTE)) return;

    const email =  makeid(9) + "@gmail.com";
    const passowrd = makeid(7);
    console.log(email, passowrd);

    const salt = await bcrypt.genSalt();
    const hashedpassword = await bcrypt.hash(passowrd, salt);

    await Admin.create({
      email: email,
      password: hashedpassword 
    });

    return res.status(200).json({ message: "Admin successfully added" });

  } catch (err) {
    errorHandler(req, res, err, ROUTE)
  }
};

function makeid(length) {
  var result = "";
  var characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  var charactersLength = characters.length;
  for (var i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
  }
  return result;
}

 