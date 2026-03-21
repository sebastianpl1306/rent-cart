export const getTodayString = (): string => {
  return new Date().toISOString().split("T")[0];
};

export const getTomorrowString = (): string => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split("T")[0];
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (dateStr: string): string => {
  if (!dateStr) return "";
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("es-ES", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export const calculateDays = (pickupDate: string, returnDate: string): number => {
  const pickup = new Date(pickupDate);
  const returnD = new Date(returnDate);
  const diff = returnD.getTime() - pickup.getTime();
  return Math.max(1, Math.ceil(diff / (1000 * 60 * 60 * 24)));
};

export const calculatePrice = (dailyPrice: number, days: number): number => {
  return dailyPrice * days;
};

export const applyDiscount = (price: number, discountPct: number): number => {
  return price * (1 - discountPct / 100);
};

export const DISCOUNT_PERCENTAGE = 40;