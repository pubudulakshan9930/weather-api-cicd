
FROM docker:cli AS docker-cli

FROM jenkins/jenkins:lts-jdk21

USER root

# Install Docker CLI
COPY --from=docker-cli /usr/local/bin/docker /usr/local/bin/docker

# Install kubectl v1.37.0 (Linux AMD64)
ARG KUBECTL_VERSION=v1.37.0

RUN curl -fsSLo /usr/local/bin/kubectl \
    https://dl.k8s.io/release/${KUBECTL_VERSION}/bin/linux/amd64/kubectl \
    && curl -fsSLo /tmp/kubectl.sha256 \
    https://dl.k8s.io/release/${KUBECTL_VERSION}/bin/linux/amd64/kubectl.sha256 \
    && echo "$(cat /tmp/kubectl.sha256)  /usr/local/bin/kubectl" | sha256sum --check \
    && chmod +x /usr/local/bin/kubectl \
    && rm /tmp/kubectl.sha256

USER jenkins
