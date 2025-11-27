import express from 'express';
import { jwtMiddleware } from '../import.js';
import { loginAdmin } from '../controller/logAdmin.js';
import { Addadmin } from '../controller/addAdmin.js';
import { NewAdmin } from '../controller/newAdmin.js';
import { deleteAdmin } from '../controller/deleteAdmin.js';

const adminRoutes = express.Router();

adminRoutes.get('/get-admin', Addadmin)

adminRoutes.post('/login', loginAdmin );
adminRoutes.post('/new-admin', jwtMiddleware, NewAdmin );
adminRoutes.post('/delete-admin', jwtMiddleware, deleteAdmin );



export default adminRoutes;