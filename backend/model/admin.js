import { model, Schema } from "mongoose";


const AdminSchema = new Schema({
    email: {type: String, required: true, unique: true},
    password: {type: String, required: true}
}, {
    timestamps: true
});


export const Admin = new model('admin_ctrl', AdminSchema);