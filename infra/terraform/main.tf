# Style: Serpent Constellation — Terraform recreates the local Docker test target on the Oracle Cloud lab host.
terraform {
  required_version = ">= 1.5.0"
  required_providers {
    docker = { source = "kreuzwerker/docker", version = "~> 4.5" }
  }
}

provider "docker" {}

resource "docker_image" "glitchserpent" {
  name = "glitchserpent-multipage:terraform"
  build { context = "../.." }
  keep_locally = true
}

resource "docker_container" "glitchserpent" {
  name    = "glitchserpent-terraform"
  image   = docker_image.glitchserpent.image_id
  restart = "unless-stopped"
  ports {
    internal = 80
    external = 8082
  }
}
