import { Server } from "socket.io";
import http from "http";
import Screen from "../models/Screen.js"; // Mongoose model

// Tracks current cycle and interval for each room
const cycleState = {};

export function setupAdSocketServer(app) {
  const server = http.createServer(app);
  const io = new Server(server, { cors: { origin: "*" } });

  io.on("connection", (socket) => {
    console.log("Screen connected:", socket.id);

    socket.on("joinScreenSlot", async ({ screenId, slotId }) => {
      const room = `${screenId}:${slotId}`;
      socket.join(room);

      try {
        const schedule = await getAdScheduleForSlot(screenId, slotId);
        socket.emit("fullAdSchedule", schedule);
      } catch (err) {
        socket.emit("error", { error: err.message });
      }

      // Start cycle scheduler if not already running
      if (!cycleState[room]) {
        startCycleScheduler(io, screenId, slotId, room);
      } else {
        sendCurrentCycle(io, screenId, slotId, room, cycleState[room].currentCycle);
      }
    });

    socket.on("disconnect", () => {
      console.log("Screen disconnected:", socket.id);
    });
  });

  return { server, io };
}

// Schedule cycles for a screen slot
function startCycleScheduler(io, screenId, slotId, room) {
  let currentCycle = 0;
  const cyclesPerHour = 20;

  const sendCycle = async () => {
    await sendCurrentCycle(io, screenId, slotId, room, currentCycle);
    currentCycle = (currentCycle + 1) % cyclesPerHour;
  };

  sendCycle(); // send first cycle immediately

  const intervalId = setInterval(sendCycle, 3 * 60 * 1000); // 3 min per cycle
  cycleState[room] = { currentCycle, intervalId };
}

// Emit current ad cycle to a room
async function sendCurrentCycle(io, screenId, slotId, room, cycle) {
  try {
    const schedule = await getAdScheduleForSlot(screenId, slotId);
    if (schedule.length > 0) {
      io.to(room).emit("adCycle", schedule[cycle]);
    }
  } catch (err) {
    io.to(room).emit("error", { error: err.message });
  }
}

const DEFAULT_IMAGE_URL =
  "https://res.cloudinary.com/dhy548whh/image/upload/v1751616715/Adsquare_logooooo_ozqfq9.jpg";

// Returns 20 ad cycles for a slot (each with 6 ads max)
export async function getAdScheduleForSlot(screenId, slotId) {
  const screen = await Screen.findOne({ screenId }).lean();
  if (!screen) throw new Error("Screen not found");

  const slot = (screen.slots || []).find((s) => s.slotId === slotId);
  if (!slot) throw new Error("Slot not found");

  const confirmedBookings = (slot.bookings || []).filter(b => b.status === "CONFIRMED");
  const cyclesPerHour = 20;
  const schedule = [];

  for (let cycle = 0; cycle < cyclesPerHour; cycle++) {
    const cycleAds = confirmedBookings.slice(0, 6).map((booking, idx) => ({
      order: idx + 1,
      bookingId: booking.bookingId,
      adImageUrl: booking.adImageUrl || null,
      adVideoUrl: booking.adVideoUrl || null,
      adDetails: booking.adDetails,
      adDuration: 30,
      isVacant: false,
    }));

    // Fill remaining slots with default ad
    for (let i = cycleAds.length; i < 6; i++) {
      cycleAds.push({
        order: i + 1,
        bookingId: null,
        adImageUrl: DEFAULT_IMAGE_URL,
        adDetails: "Vacant Slot",
        adDuration: 30,
        isVacant: true,
      });
    }

    schedule.push({ cycle: cycle + 1, ads: cycleAds });
  }

  return schedule;
}
