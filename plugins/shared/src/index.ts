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

export function buildMarkup({
  title,
  content,
  instanceName = "",
}: {
  title: string;
  content: string;
  instanceName?: string;
}): string {
  return `<div class="screen">
  <div class="view view--full">
    <div class="layout layout--col layout--center">
      ${content}
    </div>
    <div class="title_bar">
      <img class="image" src="" />
      <span class="title">${escapeHtml(title)}</span>
      <span class="instance">${escapeHtml(instanceName)}</span>
    </div>
  </div>
</div>`;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
