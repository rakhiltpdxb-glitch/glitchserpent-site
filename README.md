# LiftKit Engineering

See [setup, release and owner access](LIFTKIT.md) and the [progress checklist](LIFTKIT_CHECKLIST.md).
The private drafting workspace needs a Node server, persistent storage and HTTPS.
The documentation below describes the previous portfolio and its labs. Its hosting
instructions do not apply to LiftKit.

# GlitchSerpent Multi-Page DevOps Portfolio

This package contains the complete copy-paste multi-page website and its DevOps laboratory files.

## Public pages

- Home
- About
- Skills
- Projects
- Activities PDF library
- DevOps Lab
- Contact

## DevOps laboratory artefacts

- `Dockerfile` — multi-stage React-to-Nginx image
- `Jenkinsfile` — build and smoke-test pipeline
- `infra/terraform/main.tf` — Terraform Docker laboratory
- `k8s/glitchserpent.yaml` — K3s two-replica deployment
- `monitoring/README.md` — Prometheus and Grafana commands
- `.github/workflows/pages.yml` — GitHub Pages CI and deployment

Follow `docs/BEGINNER_ORACLE_DEVOPS_MANUAL.md` from the top. It is written for a beginner and does not require you to alter source code.
