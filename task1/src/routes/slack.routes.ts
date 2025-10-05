import express from "express";
import {
  sendMessage,
  scheduleMessage,
  getMessageHistory,
  updateMessage,
  deleteMessage,
  getChannels,
} from "../controller/slack.controller";

const router = express.Router();

router.post("/send-message", sendMessage);
router.post("/schedule", scheduleMessage);
router.get("/history", getMessageHistory);
router.post("/update", updateMessage);
router.post("/delete", deleteMessage);
router.get("/channels", getChannels);

export default router;
