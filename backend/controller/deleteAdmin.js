import { Admin } from "../model/admin.js";
import { errorHandler, isConnectionToDbLost } from "../utils.js";

export const deleteAdmin = async (req, res) => {
  const ROUTE = "admin/delete-admin"
  try {
    const { email } = req.body;
    if (isConnectionToDbLost(req, res, ROUTE)) return;

    const deletionAck = await Admin.deleteOne({ email: email })

    if (!deletionAck['acknowledged']) throw new Error("Failed deletion of admin");

    res.status(200).json(deletionAck)

  } catch (err) {
    errorHandler(req, res, err, ROUTE)
  }
}
