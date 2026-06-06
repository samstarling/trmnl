import {
  buildMarkup,
  extractBearerToken,
  jsonResponse,
  type TrmnlInstallation,
  type TrmnlMarkupResponse,
} from "@trmnl-plugins/shared";

export interface Env {
  TRMNL_KV: KVNamespace;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const { method } = request;
    const { pathname } = url;

    if (method === "GET" && pathname === "/install") {
      return handleInstall(url);
    }
    if (method === "POST" && pathname === "/install/success") {
      return handleInstallSuccess(request, env);
    }
    if (method === "POST" && pathname === "/markup") {
      return handleMarkup(request, env);
    }
    if (method === "POST" && pathname === "/uninstall") {
      return handleUninstall(request, env);
    }

    return new Response("Not Found", { status: 404 });
  },
};

async function handleInstall(url: URL): Promise<Response> {
  const code = url.searchParams.get("code");
  const callbackUrl = url.searchParams.get("installation_callback_url");

  if (!code || !callbackUrl) {
    return new Response("Missing required parameters", { status: 400 });
  }

  const tokenRes = await fetch("https://trmnl.com/oauth/token", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code }),
  });

  const tokenData = (await tokenRes.json()) as {
    access_token?: string;
    error?: boolean;
  };

  if (tokenData.error || !tokenData.access_token) {
    return new Response("Token exchange failed", { status: 502 });
  }

  return Response.redirect(callbackUrl, 302);
}

async function handleInstallSuccess(
  request: Request,
  env: Env
): Promise<Response> {
  const accessToken = extractBearerToken(request);
  if (!accessToken) {
    return jsonResponse({ error: "Unauthorized" }, 401);
  }

  const body = (await request.json()) as {
    plugin_setting_id: string;
    user?: TrmnlInstallation["user"];
  };

  if (!body.plugin_setting_id) {
    return jsonResponse({ error: "Missing plugin_setting_id" }, 400);
  }

  const installation: TrmnlInstallation = {
    accessToken,
    user: body.user,
  };

  await env.TRMNL_KV.put(
    `installation:${body.plugin_setting_id}`,
    JSON.stringify(installation)
  );

  return jsonResponse({ status: "ok" });
}

async function handleMarkup(
  _request: Request,
  _env: Env
): Promise<Response> {
  const content = `
    <span class="content content--xlarge">Hello</span>
  `.trim();

  const markup = buildMarkup({ title: "Hello World", content });

  const response: TrmnlMarkupResponse = {
    markup,
    markup_half_vertical: markup,
    markup_half_horizontal: markup,
    markup_quadrant: markup,
  };

  return jsonResponse(response);
}

async function handleUninstall(
  request: Request,
  env: Env
): Promise<Response> {
  const body = (await request.json()) as { plugin_setting_id?: string };

  if (body.plugin_setting_id) {
    await env.TRMNL_KV.delete(`installation:${body.plugin_setting_id}`);
  }

  return jsonResponse({ status: "ok" });
}
