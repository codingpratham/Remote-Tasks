import { Request, Response } from "express";
import { WebClient } from "@slack/web-api";
import dotenv from "dotenv";
dotenv.config();

export const slack = new WebClient(process.env.SLACK_BOT_TOKEN);


export const sendMessage = async (req: Request, res: Response) => {
    try {
        const { channel, text, blocks } = req.body;
        
        const result = await slack.chat.postMessage({
            channel,
            text,
            blocks,
        });
        
        return res.status(200).json({ ok: true, result });
    } catch (error) {
    console.error("Error sending Slack message:", error);
    return res.status(500).json({ ok: false, error: "Failed to send message" });
}
};


export const scheduleMessage = async (req: Request, res: Response) => {
  try {
    const { channel, text, post_at } = req.body; 

    if (!channel || !text || !post_at) {
      return res.status(400).json({ ok: false, error: "channel, text, and post_at are required" });
    }

    const now = Math.floor(Date.now() / 1000);
    if (post_at <= now) {
      return res.status(400).json({ ok: false, error: "post_at must be a future timestamp" });
    }

    const result = await slack.chat.scheduleMessage({
      channel,
      text,
      post_at,
    });

    return res.status(200).json({ ok: true, result });
  } catch (error) {
    console.error("Error scheduling Slack message:", error);
    return res.status(500).json({ ok: false, error: "Failed to schedule message" });
  }
};


export const getMessageHistory = async (req: Request, res: Response) => {
    try {
        const { channel, limit = 50 } = req.query as { channel: string; limit?: string };
        
        const result = await slack.conversations.history({
            channel,
            limit: Number(limit),
        });
        
        return res.status(200).json({ ok: true, result });
  } catch (error) {
      console.error("Error fetching Slack message history:", error);
      return res.status(500).json({ ok: false, error: "Failed to fetch history" });
    }
};

export const updateMessage = async (req: Request, res: Response) => {
    try {
        const { channel, ts, text, blocks } = req.body;
        
        const result = await slack.chat.update({
            channel,
            ts,
            text,
            blocks,
        });
        
        return res.status(200).json({ ok: true, result });
    } catch (error) {
        console.error("Error updating Slack message:", error);
        return res.status(500).json({ ok: false, error: "Failed to update message" });
    }
};

export const deleteMessage = async (req: Request, res: Response) => {
    try {
        const { channel, ts } = req.body;
        
        const result = await slack.chat.delete({
            channel,
            ts,
        });
        
        return res.status(200).json({ ok: true, result });
    } catch (error) {
        console.error("Error deleting Slack message:", error);
        return res.status(500).json({ ok: false, error: "Failed to delete message" });
  }
};

export const getChannels = async (req: Request, res: Response) => {
    console.log("SLACK_BOT_TOKEN =", process.env.SLACK_BOT_TOKEN ? "Loaded ✅" : "Missing ❌");
    const authTest = await slack.auth.test();
    console.log("Auth Test Result:", authTest);

    try {
        const result = await slack.conversations.list();
        return res.status(200).json({ ok: true, channels: result.channels });
    } catch (error) {
        console.error("Error fetching channels:", error);
        return res.status(500).json({ ok: false, error: "Failed to fetch channels" });
    }
};
