/** "+33123456789" → "01 23 45 67 89" */
export const formatPhone = (phone: string) =>
  phone.replace(/^\+33/, "0").replace(/(\d{2})(?=\d)/g, "$1 ");

/** "11:00" → "11 h", "11:30" → "11 h 30" */
export const formatTime = (time: string) => {
  const [hours, minutes] = time.split(":");
  return `${Number(hours)} h${minutes === "00" ? "" : ` ${minutes}`}`;
};

/** ["penne", "fusilli", "riz"] → "Penne, fusilli ou riz" */
export const formatChoices = (options: string[]) => {
  const list = new Intl.ListFormat("fr", { type: "disjunction" }).format(options);
  return list.charAt(0).toUpperCase() + list.slice(1);
};
