const MINUTE = 60_000;

/** The wall clock in a time zone at this moment. */
export function clockIn(timeZone: string, now: number) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const read = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  const hour = Number(read("hour"));
  return {
    time: `${read("hour")}:${read("minute")}`,
    weekday: read("weekday"),
    hour,
    minute: Number(read("minute")),
    /** Roughly. Near enough to pick a colour by, all year round. */
    daytime: hour >= 6 && hour < 19,
  };
}

/** How many hours the first place is ahead of the second. Below zero when it's behind. */
export function hoursAhead(first: string, second: string, now: number) {
  const a = clockIn(first, now);
  const b = clockIn(second, now);
  const minutes = a.hour * 60 + a.minute - (b.hour * 60 + b.minute);
  // Across midnight the plain difference is a day out.
  const wrapped = ((minutes + 2160) % 1440) - 720;
  return wrapped / 60;
}

/** Calls back at the start of every minute. */
export function onMinute(callback: () => void) {
  let timer: ReturnType<typeof setTimeout>;
  const wait = () => {
    timer = setTimeout(
      () => {
        callback();
        wait();
      },
      MINUTE - (Date.now() % MINUTE),
    );
  };
  wait();
  return () => clearTimeout(timer);
}

/** This minute, as a time that stays the same until the next one. */
export const thisMinute = () => Date.now() - (Date.now() % MINUTE);
