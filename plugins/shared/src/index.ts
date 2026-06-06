export interface TrmnlInstallation {
  accessToken: string;
  user?: {
    uuid: string;
    email: string;
    time_zone_iana: string;
  };
}

export interface TrmnlMarkupResponse {
  markup: string;
  markup_half_vertical: string;
  markup_half_horizontal: string;
  markup_quadrant: string;
}

export function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

export function extractBearerToken(request: Request): string | null {
  const auth = request.headers.get("Authorization");
  if (!auth?.startsWith("Bearer ")) return null;
  return auth.slice(7);
}
