type Occasion = {
  startsAt: string;
  endsAt: string;
  greeting?: string;
  illustration: string;
  accent: string;
  surface: string;
  light: string;
};

const occasions: readonly Occasion[] = [
  {
    startsAt: "2026-12-07T00:00:00+05:30",
    endsAt: "2026-12-26T00:00:00+05:30",
    illustration: "/image/occasions/christmas-papa.webp",
    accent: "#792b22",
    surface: "#fff5e5",
    light: "#ffcb73",
  },
];

export function getOccasionState(now: number) {
  const active = occasions.find(({ startsAt, endsAt }) =>
    Date.parse(startsAt) <= now && now < Date.parse(endsAt)
  );
  const nextChange = Math.min(
    ...occasions.flatMap(({ startsAt, endsAt }) => [Date.parse(startsAt), Date.parse(endsAt)])
      .filter((time) => time > now)
  );

  return { active: active ?? null, nextChange };
}
