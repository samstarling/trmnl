# TRMNL Plugins

A monorepo of TRMNL e-ink display plugins, hosted on Cloudflare Workers and deployed via Terraform + GitHub Actions.

## Structure

- `plugins/shared/` — shared TypeScript utilities (`TrmnlInstallation`, `TrmnlMarkupResponse`, `extractBearerToken`, `jsonResponse`)
- `plugins/hello-world/` — minimal reference plugin
- `plugins/tube-status/` — London tube/DLR/Elizabeth line status via TfL API
- `infrastructure/terraform/` — Cloudflare KV namespaces; reusable module at `modules/trmnl-plugin/`
- `.github/workflows/deploy.yml` — CI: `terraform apply` then `turbo run deploy`

## Adding a new plugin

1. Copy an existing plugin directory
2. Update `name` in `package.json` and `wrangler.toml`
3. Add a `<name>.tf` file in `infrastructure/terraform/` calling the `trmnl-plugin` module
4. Add the KV namespace output to `infrastructure/terraform/outputs.tf`
5. Run `terraform apply`, copy the KV namespace ID into `wrangler.toml`
6. Register the plugin at trmnl.com with the worker URLs

## Deployment

```fish
npm run build    # build all plugins (turbo, parallel)
npm run deploy   # build + deploy all plugins (turbo, parallel)
```

Each plugin also supports `npm run dev` for local development via `wrangler dev`.

## TRMNL plugin endpoints

Every plugin implements:
- `GET /install` — OAuth code exchange, redirects to `installation_callback_url`
- `POST /install/success` — receives Bearer token + `plugin_setting_id`, stores in KV
- `POST /markup` — returns JSON with `markup`, `markup_half_vertical`, `markup_half_horizontal`, `markup_quadrant`
- `POST /uninstall` — deletes installation from KV

## Markup

Markup is rendered with Hono JSX (`hono/jsx`). TRMNL wraps the returned HTML in the outer screen/view structure, so markup should start from the layout level:

```tsx
/** plugins/<name>/src/markup.tsx */
function MyMarkup() {
  return (
    <>
      <div class="layout layout--col">
        {/* content */}
      </div>
      <div class="title_bar">
        <span class="title">Plugin Name</span>
        <span class="instance"></span>
      </div>
    </>
  );
}
```

TRMNL framework docs (CSS classes, layout, typography, components): **https://trmnl.com/framework/docs/3.1**

## Infrastructure

Terraform manages Cloudflare KV namespaces only. Wrangler deploys the worker scripts.

Required GitHub secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `TF_API_TOKEN`.

Terraform state is stored in HCP Terraform (org: `samstarling`, workspace: `trmnl`).
