// Teaching example. Inputs and results are fixture data, with no provider or app dependencies.
export type Connection = {
  arrivalMinute: number;
  departureMinute: number;
  walkMinutes: number | null;
  bufferMinutes: number;
};

export function assessConnection(input: Connection) {
  const { arrivalMinute, departureMinute, walkMinutes, bufferMinutes } = input;
  const minutes = walkMinutes === null
    ? [arrivalMinute, departureMinute, bufferMinutes]
    : [arrivalMinute, departureMinute, walkMinutes, bufferMinutes];

  if (minutes.some((value) => !Number.isSafeInteger(value) || value < 0)) {
    throw new TypeError("Expected non-negative integer minutes on one timeline");
  }
  if (departureMinute < arrivalMinute) return { status: "missed", spareMinutes: null } as const;
  if (walkMinutes === null) return { status: "unknown", spareMinutes: null } as const;

  const spareMinutes = departureMinute - arrivalMinute - walkMinutes - bufferMinutes;
  return { status: spareMinutes < 0 ? "missed" : "feasible", spareMinutes } as const;
}
