pipeline {
  agent any
  environment {
    IMAGE = "amolgajakosh/devops-demo"
    KUBECONFIG_CRED = 'kubeconfig'
    DOCKER_CRED = 'dockerhub-cred'
  }
  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }
    stage('Build') {
      steps {
        sh 'docker --version || true'
        script {
          dockerImage = docker.build("${IMAGE}:${BUILD_NUMBER}")
        }
      }
    }
    stage('Unit Test') {
      steps {
        sh 'echo "No unit tests configured; add your test runner here"'
      }
    }
    stage('Push') {
      steps {
        withCredentials([usernamePassword(credentialsId: env.DOCKER_CRED, usernameVariable: 'DOCKER_USER', passwordVariable: 'DOCKER_PASS')]) {
          sh "echo $DOCKER_PASS | docker login -u $DOCKER_USER --password-stdin"
          sh "docker tag ${IMAGE}:${BUILD_NUMBER} ${IMAGE}:latest"
          sh "docker push ${IMAGE}:${BUILD_NUMBER}"
          sh "docker push ${IMAGE}:latest"
        }
      }
    }
  stage('Deploy to K8s') {
    steps {
      withCredentials([file(credentialsId: env.KUBECONFIG_CRED, variable: 'KUBECONFIG_FILE')]) {
        sh 'mkdir -p $HOME/.kube'
        sh 'cp $KUBECONFIG_FILE $HOME/.kube/config'
        sh "kubectl set image deployment/devops-demo devops-demo=${IMAGE}:${BUILD_NUMBER} --record || kubectl apply -f k8s/"
        }
      }
    }
  }
  post {
    success {
      echo 'Pipeline finished successfully.'
    }
    failure {
      echo 'Pipeline failed.'
    }
  }
}