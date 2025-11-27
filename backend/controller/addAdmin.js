import { Admin } from "../model/admin.js";

export const Addadmin = async (req, res) => {
    try {
         const newAdmin = await Admin.create({
    email: makeid(9)+ "@gmail.com",
    password: makeid(7) 
  });
    newAdmin.save();

    if(newAdmin['_id']){
        return res.status(200).json({message: "Admin successfully added"});
    }

     res.status(500).json({ message: "Failure to add user." });
        
    } catch (err) {
        console.log("=>addAdmin path: ", err.message);
    res.status(500).json({ message: "something wrong" })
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
