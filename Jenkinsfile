
pipeline {
    agent any

    stages {

        // 1. Pipeline Initialization
        stage('Pipeline Initialization') {
            steps {
                echo 'Weather API CI/CD Pipeline Started!'
            }
        }

        // 2. Kubernetes Connection Test
        stage('Kubernetes Connection Test') {
            steps {
                withCredentials([
                    file(
                        credentialsId: 'weather-kubeconfig',
                        variable: 'KUBECONFIG'
                    )
                ]) {
                    sh '''
                        kubectl get nodes
                        kubectl get deployments
                    '''
                }
            }
        }

        // 3. Backend Tests
        stage('Backend Tests') {
            steps {
                echo 'Running backend automated tests...'

                sh '''
                    docker run --rm \
                        --volumes-from jenkins \
                        -w "$WORKSPACE/backend" \
                        python:3.14-slim \
                        sh -c "pip install --no-cache-dir -r requirements.txt && python -m pytest -v"
                '''
            }
        }

        // 4. Frontend Build
        stage('Frontend Build') {
            steps {
                echo 'Building React frontend for production...'

                sh '''
                    docker run --rm \
                        --volumes-from jenkins \
                        -w "$WORKSPACE/frontend" \
                        node:24-alpine \
                        sh -c "npm ci && npm run build"
                '''
            }
        }

        // 5. Docker Image Build
        stage('Docker Image Build') {
            steps {
                echo 'Building Docker images...'

                sh '''
                    docker build \
                        -t pubudul/weather-api-backend:${BUILD_NUMBER} \
                        -t pubudul/weather-api-backend:latest \
                        "$WORKSPACE/backend"

                    docker build \
                        -t pubudul/weather-api-frontend:${BUILD_NUMBER} \
                        -t pubudul/weather-api-frontend:latest \
                        "$WORKSPACE/frontend"
                '''
            }
        }

        // 6. Docker Hub Push
        stage('Docker Hub Push') {
            steps {
                echo 'Pushing Docker images to Docker Hub...'

                withCredentials([
                    usernamePassword(
                        credentialsId: 'dockerhub-credentials',
                        usernameVariable: 'DOCKERHUB_USERNAME',
                        passwordVariable: 'DOCKERHUB_TOKEN'
                    )
                ]) {
                    sh '''
                        set +x

                        export DOCKER_CONFIG="$(mktemp -d)"

                        trap 'docker logout >/dev/null 2>&1 || true; rm -rf "$DOCKER_CONFIG"' EXIT

                        echo "$DOCKERHUB_TOKEN" | docker login \
                            --username "$DOCKERHUB_USERNAME" \
                            --password-stdin

                        docker push pubudul/weather-api-backend:${BUILD_NUMBER}
                        docker push pubudul/weather-api-backend:latest

                        docker push pubudul/weather-api-frontend:${BUILD_NUMBER}
                        docker push pubudul/weather-api-frontend:latest
                    '''
                }
            }
        }

        // 7. Kubernetes Deployment
        stage('Kubernetes Deployment') {
            steps {
                echo 'Deploying Weather API to Kubernetes...'

                withCredentials([
                    file(
                        credentialsId: 'weather-kubeconfig',
                        variable: 'KUBECONFIG'
                    )
                ]) {
                    sh '''
                        kubectl set image deployment/backend-deployment \
                            backend=pubudul/weather-api-backend:${BUILD_NUMBER}

                        kubectl set image deployment/frontend-deployment \
                            frontend=pubudul/weather-api-frontend:${BUILD_NUMBER}

                        kubectl rollout status deployment/backend-deployment \
                            --timeout=180s

                        kubectl rollout status deployment/frontend-deployment \
                            --timeout=180s
                    '''
                }
            }
        }
    }
}
