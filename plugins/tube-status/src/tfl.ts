export interface TflLine {
  id: string;
  name: string;
  lineStatuses: Array<{
    statusSeverity: number;
    statusSeverityDescription: string;
    reason?: string;
  }>;
}

export async function fetchTubeStatus(apiKey: string): Promise<TflLine[]> {
  const url = new URL("https://api.tfl.gov.uk/Line/Mode/tube,dlr/Status");
  url.searchParams.set("app_key", apiKey);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`TfL API error: ${res.status}`);
  return res.json() as Promise<TflLine[]>;
}

export function primaryStatus(line: TflLine) {
  const status = line.lineStatuses[0];
  return {
    description: status?.statusSeverityDescription ?? "Unknown",
    isGood: status?.statusSeverity === 10,
  };
}
