export interface TflLine {
  id: string;
  name: string;
  lineStatuses: Array<{
    statusSeverity: number;
    statusSeverityDescription: string;
    reason?: string;
  }>;
}

const CACHE_KEY = "cache:tube-status";
const CACHE_TTL_SECONDS = 60;

export async function fetchTubeStatus(
  apiKey: string,
  kv: KVNamespace
): Promise<TflLine[]> {
  const cached = await kv.get(CACHE_KEY);
  if (cached) return JSON.parse(cached) as TflLine[];

  const url = new URL("https://api.tfl.gov.uk/Line/Mode/tube,dlr,elizabeth-line/Status");
  url.searchParams.set("app_key", apiKey);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`TfL API error: ${res.status}`);
  const data = (await res.json()) as TflLine[];

  await kv.put(CACHE_KEY, JSON.stringify(data), {
    expirationTtl: CACHE_TTL_SECONDS,
  });

  return data;
}

export function primaryStatus(line: TflLine) {
  const status = line.lineStatuses[0];
  return {
    description: status?.statusSeverityDescription ?? "Unknown",
    isGood: status?.statusSeverity === 10,
  };
}
