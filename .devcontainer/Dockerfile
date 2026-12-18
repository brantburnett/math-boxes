FROM mcr.microsoft.com/devcontainers/typescript-node:5-24-trixie

# For Cypress support (Debian trixie package names)
RUN apt-get update && \
    apt-get install -y --no-install-recommends \
        libgtk2.0-0t64 libgtk-3-0t64 libgbm-dev libnotify-dev libnss3 libxss1 libasound2t64 libxtst6 xauth xvfb && \
    rm -rf /var/lib/apt/lists/*
