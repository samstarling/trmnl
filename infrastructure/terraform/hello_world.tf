module "hello_world" {
  source = "./modules/trmnl-plugin"

  cloudflare_account_id = var.cloudflare_account_id
  plugin_name           = "trmnl-hello-world"
}
