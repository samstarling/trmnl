module "tube_status" {
  source = "./modules/trmnl-plugin"

  cloudflare_account_id = var.cloudflare_account_id
  plugin_name           = "trmnl-tube-status"
}
