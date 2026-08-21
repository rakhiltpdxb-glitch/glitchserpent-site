# Style: Serpent Constellation — local/private Jenkins control plane for a personal Oracle Cloud laboratory.
FROM jenkins/jenkins:lts-jdk21

USER root
RUN apt-get update \
  && apt-get install -y --no-install-recommends docker.io curl \
  && rm -rf /var/lib/apt/lists/*

USER jenkins
