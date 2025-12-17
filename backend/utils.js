import mongoose from "mongoose";

export const logger = (method, message, route) =>
  console.log(`${method} => ${route} | ${message} | ${new Date()}`);

export const isConnectionToDbLost = (req, res, route) => {
  if (mongoose.connection.readyState !== 1) {
    logger(req.method, "Connection to database has been lost.", route);
    res.status(400).json({ err: "Something went wrong, try again later." });
    return true;
  }
  return false;
};

// export const isQueryFailed = (req, res, query, route) => {
//   if (query) {
//     logger(req.method, "Unsuccessful query.", route)
//     res.status(400).json({ err: "Something went wrong, try again later." })
//     return true
//   }
//   return false
// }

export const errorHandler = (req, res, err, route) => {
  const failedDeletionAdmin = () =>
    res.status(400).json({ message: "Someting went wrong, try again later" });
  const failedCreateNewDocment = () => {
    res.status(400).json({message: "Something went wrong with your request. Please try again later"});
  };
  const failedLogin = ()=>{
    res.status(400).json({message: "wrong or invalid credentials"});
  }
  const errorMap = new Map([
    ["Failed deletion of admin", failedDeletionAdmin],
    ["CastError:", failedCreateNewDocment],
    ["ValidationError:", failedCreateNewDocment],
    ["MongoServerError:", failedCreateNewDocment],
    ["Incorrect email or passowrd", failedLogin],
  ]);

  for (const [key, func] of errorMap) {
    if (err.message.includes(key)) {
      logger(req.method, `Something went wrong :${key}`, route);
      func();
      return;
    }
  }
};
