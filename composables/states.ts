export const useEstimates = () =>
  useState<{ user: string; estimate: number }[]>("estimates", () => []);
export const useUser = () => useState<string>("user", () => "user");
