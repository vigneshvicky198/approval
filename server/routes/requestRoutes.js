import express from "express";
import {
  createRequest,
  getAllRequests,
  deleteRequest,
  updateRequest,
} from "../controllers/requestController.js";

const router = express.Router();

router.post("/", createRequest);
router.get("/", getAllRequests); 
router.delete("/:id", deleteRequest);
router.put("/:id", updateRequest);

export default router;