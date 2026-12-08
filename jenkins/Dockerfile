FROM jenkins/jenkins:lts

USER root

# Bake Node.js, npm, Docker CLI, Docker Compose & curl into Jenkins image
RUN apt-get update -qq && apt-get install -y -qq \
    nodejs \
    npm \
    docker.io \
    docker-compose \
    curl \
    && rm -rf /var/lib/apt/lists/*
