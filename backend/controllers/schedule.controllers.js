import { getAdScheduleForSlot } from "../sockets/scheduler.server.js";

export async function getFullAdSchedule(req, res) {
  const { screenId, slotId } = req.params;
  try {
    const schedule = await getAdScheduleForSlot(screenId, slotId);
    res.json(schedule);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}