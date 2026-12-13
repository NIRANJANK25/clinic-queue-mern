import * as queueService from "../services/queueService.js";

export const getQueue = async (req, res) => res.json(await queueService.getQueue(req.user));

export const book = async (req, res) => {
  await queueService.book(req.user.id, req.body?.slot);
  res.status(201).json({ message: "Booked" });
};

export const next = async (req, res) => {
  await queueService.callNext();
  res.json({ message: "Called next" });
};

export const cancel = async (req, res) => {
  await queueService.cancel(req.user.id);
  res.json({ message: "Cancelled" });
};

export const skip = async (req, res) => {
  await queueService.skip();
  res.json({ message: "Skipped" });
};
