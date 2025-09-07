export const getUpcomingDates = (count = 7) => {
  return Array.from({ length: count }, (_, i) => {
    const date = new Date(Date.now() + i * 86400000); // 1 day = 86400000 ms
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }).replace(/ /g, ' ');
  });
};

export const getLowestSlotPrice = (slots = []) => {
  const availablePrices = slots
    .filter(slot => typeof slot.price === "number")
    .map(slot => slot.price);
    
  return availablePrices.length > 0 ? Math.min(...availablePrices) : null;
};
export const getHighestSlotPrice = (slots = []) => {
  const availablePrices = slots
    .filter(slot => typeof slot.price === "number")
    .map(slot => slot.price);
    
  return availablePrices.length > 0 ? Math.max(...availablePrices) : null;
};
export const getAverageSlotPrice = (slots = []) => {
  const availablePrices = slots
    .filter(slot => typeof slot.price === "number")
    .map(slot => slot.price);

  if (availablePrices.length === 0) return null;

  const total = availablePrices.reduce((sum, price) => sum + price, 0);
  return Math.round(total / availablePrices.length  );
};

export const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};
