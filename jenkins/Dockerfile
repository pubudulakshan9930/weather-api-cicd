
# Get Docker CLI from the official Docker image
FROM docker:cli AS docker-cli

# Start with the official Jenkins LTS image
FROM jenkins/jenkins:lts-jdk21

# Switch to root to install the Docker CLI
USER root

# Copy Docker CLI into Jenkins
COPY --from=docker-cli /usr/local/bin/docker /usr/local/bin/docker

# Return to the Jenkins user
USER jenkins
