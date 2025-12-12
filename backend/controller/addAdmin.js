import { Admin } from "../model/admin.js";
import { errorHandler, isConnectionToDbLost, logger } from "../utils.js";

export const Addadmin = async (req, res) => {
  const ROUTE = "admin/get-admin"
  logger(req.method, "", ROUTE)
  try {
    if (isConnectionToDbLost(req, res, ROUTE)) return;

    await Admin.create({
      email: makeid(9) + "@gmail.com",
      password: makeid(7)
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

console.log(makeid(5));
