export const useRoom = () => useState<[]>("room", () => []);

export const useMessageLog = () => useState<[]>("messageLog", () => []);

export const useReveal = () => useState<boolean>("reveal", () => false);
export const useRevealConfirmed = () =>
  useState<boolean>("revealConfirmed", () => false);

export const useUser = () => useState<string>("user", () => "");

export const useSelectedCard = () => useState<string>("selectedCard", () => "");
