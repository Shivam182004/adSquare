const DEFAULT_AD = {
  bookingId: null,
  adImageUrl: "https://res.cloudinary.com/dhy548whh/image/upload/v1751616715/Adsquare_logooooo_ozqfq9.jpg",
  adDetails: "Vacant Slot",
  adDuration: 30,
  isVacant: true,
};

function fillAdSlots(ads) {
  let fullAds = ads.slice(0, 6);
  while (fullAds.length < 6) {
    fullAds.push({ ...DEFAULT_AD, order: fullAds.length + 1 });
  }
  return fullAds;
}

export default fillAdSlots;