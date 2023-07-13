export const useRoom = () => useState<string[]>("room", () => []);

export const useMessageLog = () => useState<[]>("messageLog", () => []);

export const useReveal = () => useState<boolean>("reveal", () => false);
export const useRevealConfirmed = () =>
  useState<boolean>("revealConfirmed", () => false);

export const useUser = () => useState<string>("user", () => "");

export const useSelectedCard = () => useState<string>("selectedCard", () => "");

export const useStoryTitle = () => useState<string>("storyTitle", () => "");
export const useEnterStory = () => useState<boolean>("enterStory", () => true);

export const useColorPicker = () => useState<number>("colorPicker", () => 0);
