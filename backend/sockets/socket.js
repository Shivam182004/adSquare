import { io } from "socket.io-client";

const DEFAULT_AD = {
  order: null,
  bookingId: null,
  adImageUrl:
    "https://res.cloudinary.com/dhy548whh/image/upload/v1742983685/rlzog1rtfnknegppuick.png",
  adDetails: "Vacant Slot",
  adDuration: 30,
  isVacant: true,
};

const socket = io("http://localhost:5001"); 

socket.on("connect", () => {
  console.log("Connected to WebSocket server");
  socket.emit("joinScreenSlot", { screenId: "SCR73226", slotId: "SLT22371" });
});

socket.on("adCycle", (cycle) => {
  let ads = cycle.ads.slice(0, 6);
  while (ads.length < 6) {
    ads.push({ ...DEFAULT_AD, order: ads.length + 1 });
  }

  function playAdsFromCurrent(ads, index) {
    if (index >= ads.length) return;
    const ad = ads[index];
    if (ad.isVacant) {
      console.log(`Now showing default ad for slot ${index + 1}:`, ad);
    } else {
      console.log(`Now showing user ad for slot ${index + 1}:`, ad);
    }
    setTimeout(() => {
      playAdsFromCurrent(ads, index + 1);
    }, ad.adDuration * 1000);
  }

  playAdsFromCurrent(ads, 0);
});

socket.on("fullAdSchedule", (schedule) => {
  console.log("Received all 20 cycles for the hour:", schedule);
});

socket.on("error", (err) => {
  console.error("Error from server:", err);
});