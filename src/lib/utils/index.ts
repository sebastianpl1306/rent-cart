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

export const applyDiscount = (price: number, discountPct: number): number => {
  return price * (1 - discountPct / 100);
};

export const DISCOUNT_PERCENTAGE = 40;