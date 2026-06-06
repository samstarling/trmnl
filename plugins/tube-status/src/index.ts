import { Hono } from "hono";
import { extractBearerToken, type TrmnlInstallation, type TrmnlMarkupResponse } from "@trmnl-plugins/shared";
import { fetchTubeStatus } from "./tfl";
import { renderTubeStatusMarkup } from "./markup";

export interface Env {
  TRMNL_KV: KVNamespace;
  TFL_API_KEY: string;
}

const app = new Hono<{ Bindings: Env }>();

app.get("/install", async (c) => {
  const code = c.req.query("code");
  const callbackUrl = c.req.query("installation_callback_url");

  if (!code || !callbackUrl) {
    return c.text("Missing required parameters", 400);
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
    return c.text("Token exchange failed", 502);
  }

  return c.redirect(callbackUrl, 302);
});

app.post("/install/success", async (c) => {
  const accessToken = extractBearerToken(c.req.raw);
  if (!accessToken) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  const body = (await c.req.json()) as {
    plugin_setting_id: string;
    user?: TrmnlInstallation["user"];
  };

  if (!body.plugin_setting_id) {
    return c.json({ error: "Missing plugin_setting_id" }, 400);
  }

  const installation: TrmnlInstallation = { accessToken, user: body.user };
  await c.env.TRMNL_KV.put(
    `installation:${body.plugin_setting_id}`,
    JSON.stringify(installation)
  );

  return c.json({ status: "ok" });
});

app.post("/markup", async (c) => {
  let lines;
  try {
    lines = await fetchTubeStatus(c.env.TFL_API_KEY, c.env.TRMNL_KV);
  } catch (err) {
    console.error("[markup] TfL fetch failed:", err);
    return c.json({ error: "Failed to fetch tube status" }, 502);
  }
  const markup = renderTubeStatusMarkup(lines);

  const response: TrmnlMarkupResponse = {
    markup,
    markup_half_vertical: markup,
    markup_half_horizontal: markup,
    markup_quadrant: markup,
  };

  return c.json(response);
});

app.post("/uninstall", async (c) => {
  const body = (await c.req.json()) as { plugin_setting_id?: string };

  if (body.plugin_setting_id) {
    await c.env.TRMNL_KV.delete(`installation:${body.plugin_setting_id}`);
  }

  return c.json({ status: "ok" });
});

export default app;
