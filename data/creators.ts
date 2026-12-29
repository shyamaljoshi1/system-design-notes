export type Creator = {
  /** Used in the address: /creators/<id> */
  id: string;
  name: string;
  handle: string;
  channel: string;
  /** Background and ink of this creator's badge and drawn covers. */
  colors: { bg: string; ink: string };
};

export const creators: Creator[] = [
  {
    id: "piyush-garg",
    name: "Piyush Garg",
    handle: "@piyushgargdev",
    channel: "https://www.youtube.com/@piyushgargdev",
    colors: { bg: "#1d3263", ink: "#ffcf6b" },
  },
  {
    id: "shubh-patel",
    name: "Shubh Patel",
    handle: "@shubhpatel_18",
    channel: "https://www.youtube.com/@shubhpatel_18",
    colors: { bg: "#0e3a37", ink: "#7fe3c6" },
  },
];

export function getCreator(id: string): Creator {
  const creator = creators.find((item) => item.id === id);
  if (!creator) throw new Error(`Unknown creator "${id}" in data/chapters.ts`);
  return creator;
}
