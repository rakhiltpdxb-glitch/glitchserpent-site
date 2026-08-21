// Style: Serpent Constellation — transparent CI steps that validate, build, test, scan, and clean up.
pipeline {
  agent any
  environment {
    IMAGE_NAME = 'glitchserpent-multipage'
    CONTAINER_NAME = 'glitchserpent-smoke'
  }
  stages {
    stage('Checkout') { steps { checkout scm } }
    stage('Validate source') {
      steps {
        sh 'test -f Dockerfile'
        sh 'test -f client/src/App.tsx'
        sh 'grep -q "GlitchSerpent" client/src/pages/Home.tsx'
      }
    }
    stage('Build image') { steps { sh 'docker build -t ${IMAGE_NAME}:${BUILD_NUMBER} .' } }
    stage('Smoke test') {
      steps {
        sh '''
          docker rm -f ${CONTAINER_NAME} || true
          docker run -d --name ${CONTAINER_NAME} -p 18080:80 ${IMAGE_NAME}:${BUILD_NUMBER}
          sleep 3
          curl --fail http://127.0.0.1:18080
        '''
      }
    }
    stage('Security check handoff') { steps { sh 'echo "Trivy and Gitleaks run in the GitHub Actions workflow; review the public repository Actions tab for scan results."' } }
  }
  post {
    always { sh 'docker rm -f ${CONTAINER_NAME} || true' }
    success { echo 'GlitchSerpent image validation passed.' }
  }
}
