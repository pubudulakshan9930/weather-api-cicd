# Weather API – End-to-End CI/CD Pipeline

## Project Overview

This project demonstrates the implementation of an end-to-end CI/CD pipeline for a full-stack Weather Application. The primary objective was to understand how modern DevOps tools and practices automate software testing, containerization, image publishing, and deployment to Kubernetes.

The application allows users to search for weather information by city. The React frontend communicates with a FastAPI backend, which retrieves weather data from the Open-Meteo API.

The CI/CD pipeline is automated using Jenkins and integrates GitHub, Docker, Docker Hub, and Kubernetes (Minikube).

## Technology Stack

### Application Development

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, Axios
- **Backend:** Python, FastAPI
- **External API:** Open-Meteo
- **Testing:** Pytest, Respx

### DevOps and CI/CD

- **Version Control:** Git, GitHub
- **CI/CD Automation:** Jenkins
- **Containerization:** Docker
- **Container Image Registry:** Docker Hub
- **Container Orchestration:** Kubernetes
- **Local Kubernetes Environment:** Minikube
- **Pipeline Definition:** Jenkinsfile (Declarative Pipeline)
- **Infrastructure Configuration:** Docker Compose

## Application Architecture

The application consists of two main services:

1. **Frontend:** A React-based user interface that allows users to search for weather information.
2. **Backend:** A FastAPI service that communicates with the Open-Meteo API and provides weather information through REST endpoints.

The frontend communicates with the backend through an HTTP API. Nginx serves the production frontend and acts as a reverse proxy for backend API requests.

## CI/CD Pipeline Workflow

The pipeline is triggered automatically when changes are pushed to the GitHub repository.

### Pipeline Stages

1. **Pipeline Initialization**
   - Starts the Jenkins pipeline.
   - Displays the pipeline execution information.

2. **Kubernetes Connection Test**
   - Uses a securely stored Kubernetes kubeconfig credential.
   - Verifies connectivity between Jenkins and the Minikube cluster.
   - Checks Kubernetes nodes and existing deployments.

3. **Backend Tests**
   - Runs backend automated tests using Pytest.
   - Uses a temporary Python Docker container to execute tests.
   - Prevents further pipeline execution if tests fail.

4. **Frontend Build**
   - Installs frontend dependencies using `npm ci`.
   - Executes the TypeScript compilation and Vite production build.
   - Uses a temporary Node.js Docker container.

5. **Docker Image Build**
   - Builds the backend Docker image.
   - Builds the frontend Docker image.
   - Creates version-specific tags using the Jenkins build number.
   - Also updates the `latest` tag.

6. **Docker Hub Push**
   - Authenticates with Docker Hub using Jenkins credentials.
   - Pushes backend and frontend images to their respective Docker Hub repositories.
   - Uses a temporary Docker configuration directory for authentication.

7. **Kubernetes Deployment**
   - Updates the backend Deployment with the newly published image.
   - Updates the frontend Deployment with the newly published image.
   - Waits for both Kubernetes rollouts to complete successfully.

## Important CI/CD Features Implemented

- Automated pipeline execution triggered by GitHub changes.
- Automated backend testing before image creation.
- Frontend production build validation.
- Docker image creation and version tagging.
- Automated Docker Hub image publishing.
- Secure handling of Docker Hub credentials through Jenkins Credentials.
- Secure Kubernetes configuration management using a Jenkins Secret File credential.
- Automated Kubernetes deployments using `kubectl`.
- Deployment rollout verification.
- Pipeline failure handling: failed backend tests prevent subsequent build, push, and deployment stages.
- Verified pipeline recovery after removing an intentionally failing test.

## What I Learned

### 1. Git and GitHub

- Understanding version control and Git repositories.
- Managing project changes using commits and pushes.
- Connecting Jenkins to a GitHub repository.
- Configuring Jenkins to retrieve a Jenkinsfile from source control.
- Understanding how SCM changes can trigger automated pipeline execution.

### 2. Docker and Containerization

- Understanding Docker images and containers.
- Writing Dockerfiles for frontend and backend applications.
- Building images using Docker CLI.
- Tagging Docker images with version numbers.
- Understanding Docker image layers and build contexts.
- Using `.dockerignore` to exclude unnecessary files.
- Running temporary containers to execute build and test commands.
- Understanding Docker volumes and container networking.
- Using Docker Compose to define and run multiple services.

### 3. Software Testing in CI

- Understanding why automated testing is important in CI/CD.
- Writing backend tests using Pytest.
- Mocking external HTTP API requests using Respx.
- Running automated tests inside a Docker container.
- Understanding how test failures affect pipeline execution.
- Verifying that failed tests prevent Docker image creation and deployment.

### 4. Jenkins and CI/CD Automation

- Understanding Continuous Integration and Continuous Delivery/Deployment.
- Installing and configuring Jenkins using Docker.
- Creating Jenkins Pipeline jobs.
- Writing Declarative Jenkinsfiles.
- Understanding pipeline stages, steps, and agents.
- Integrating Jenkins with GitHub.
- Executing shell commands inside Jenkins pipelines.
- Using Jenkins Credentials for sensitive information.
- Understanding Jenkins workspaces.
- Running build and test processes using temporary Docker containers.
- Reading Jenkins console output and troubleshooting pipeline failures.

### 5. Docker Hub and Image Management

- Creating and managing Docker Hub repositories.
- Authenticating Jenkins with Docker Hub.
- Using Jenkins credentials instead of hardcoding passwords or access tokens.
- Publishing versioned Docker images.
- Understanding the purpose of the `latest` tag.
- Automating image publishing through Jenkins.

### 6. Kubernetes Fundamentals and Deployment

- Understanding Kubernetes clusters, nodes, and Pods.
- Understanding Deployments and how they manage application Pods.
- Understanding Services and how applications communicate.
- Using ClusterIP for internal backend communication.
- Using NodePort to expose the frontend in the local Minikube environment.
- Writing Kubernetes Deployment and Service YAML manifests.
- Deploying container images to Kubernetes.
- Updating Deployment images using `kubectl set image`.
- Monitoring deployment progress using `kubectl rollout status`.
- Connecting Jenkins to Minikube for automated deployments.

### 7. DevOps Networking and Integration

- Understanding Docker bridge networks.
- Connecting multiple Docker containers through a shared network.
- Understanding how Jenkins communicates with the Kubernetes API server.
- Configuring Jenkins and Minikube to communicate across separate Docker networks.
- Understanding port mapping and service communication.
- Understanding how different DevOps tools integrate into one automated workflow.

## Pipeline Failure Testing

To verify the reliability of the CI pipeline, an intentionally failing backend test was temporarily introduced.

The test failure was detected by Jenkins, and the remaining stages were skipped:

- Frontend Build
- Docker Image Build
- Docker Hub Push
- Kubernetes Deployment

After removing the temporary test, the pipeline executed successfully again.

This confirmed that the pipeline correctly prevents an unsuccessful application build from reaching deployment.

## Project Outcome

Successfully implemented and tested an end-to-end automated CI/CD workflow:

**GitHub → Jenkins → Automated Tests → Frontend Build → Docker Image Build → Docker Hub → Kubernetes Deployment**

The project provided practical experience in integrating software development, automated testing, containerization, image management, and Kubernetes deployment into a single CI/CD workflow.

---
