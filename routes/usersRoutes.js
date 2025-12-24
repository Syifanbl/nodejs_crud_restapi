import express from "express";
import { deleteUser, getUsers, insertUser, showUser, updateUser} from "../controllers/userController.js";

const router = express.Router();

router.get("/", getUsers);
router.post("/", insertUser);
router.get("/:id",showUser);
router.put("/:id",updateUser);
router.delete("/:id", deleteUser);

export default router;

