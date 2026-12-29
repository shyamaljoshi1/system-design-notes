/** "14:45" or "1:02:03" in seconds. */
export function toSeconds(time: string) {
  return time.split(":").reduce((total, part) => total * 60 + Number(part), 0);
}

/** Adds up "mm:ss" times into "2 h 34 min". */
export function totalTime(times: string[]) {
  const minutes = Math.round(
    times.reduce((total, time) => total + toSeconds(time), 0) / 60
  );
  const hours = Math.floor(minutes / 60);
  return hours ? `${hours} h ${minutes % 60} min` : `${minutes} min`;
}

export function plural(count: number, word: string) {
  return `${count} ${word}${count === 1 ? "" : "s"}`;
}

export function youtubeUrl(videoId: string, time?: string) {
  const url = `https://www.youtube.com/watch?v=${videoId}`;
  return time ? `${url}&t=${toSeconds(time)}s` : url;
}
