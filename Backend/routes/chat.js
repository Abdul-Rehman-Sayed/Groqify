import express from "express";
import Thread from "../models/Thread.js";
import getGroqAPIResponse from "../utils/grok.js";
import protect from "../middleware/authMiddleware.js";
import { validate, chatRules } from "../middleware/validationMiddleware.js";
import { chatLimiter } from "../middleware/rateLimitMiddleware.js";

const router = express.Router();

router.get("/thread", protect, async (req, res, next) => {
  try {
    const threads = await Thread.find({ userId: req.user._id })
      .sort({ updatedAt: -1 })
      .select("threadId title updatedAt");
    res.json(threads);
  } catch (error) {
    next(error);
  }
});

router.get("/thread/:threadId", protect, async (req, res, next) => {
  const { threadId } = req.params;
  try {
    const thread = await Thread.findOne({ threadId, userId: req.user._id });
    if (!thread) {
      res.status(404);
      return next(new Error("Thread not found"));
    }
    res.json(thread.messages);
  } catch (error) {
    next(error);
  }
});

router.delete("/thread/:threadId", protect, async (req, res, next) => {
  const { threadId } = req.params;
  try {
    const deletedThread = await Thread.findOneAndDelete({
      threadId,
      userId: req.user._id,
    });
    if (!deletedThread) {
      res.status(404);
      return next(new Error("Thread not found"));
    }
    res.json({ success: "Thread deleted successfully" });
  } catch (error) {
    next(error);
  }
});

router.post(
  "/chat",
  protect,
  chatLimiter,
  chatRules,
  validate,
  async (req, res, next) => {
    const { threadId, message } = req.body;
    try {
      let thread = await Thread.findOne({ threadId, userId: req.user._id });
      if (!thread) {
        thread = new Thread({
          threadId,
          userId: req.user._id,
          title: message.slice(0, 60),
          messages: [{ role: "user", content: message }],
        });
      } else {
        thread.messages.push({ role: "user", content: message });
      }

      const historyForAI = thread.messages.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const assistantReply = await getGroqAPIResponse(historyForAI);
      if (!assistantReply) {
        res.status(502);
        return next(new Error("Failed to get response from AI"));
      }
      thread.messages.push({ role: "assistant", content: assistantReply });
      thread.updatedAt = new Date();
      await thread.save();
      res.json({ reply: assistantReply });
    } catch (error) {
      next(error);
    }
  },
);

export default router;
