output "hello_world_kv_namespace_id" {
  description = "KV namespace ID for the hello-world plugin"
  value       = module.hello_world.kv_namespace_id
}

output "tube_status_kv_namespace_id" {
  description = "KV namespace ID for the tube-status plugin"
  value       = module.tube_status.kv_namespace_id
}
