# DevOps CI/CD Demo


This repo contains a minimal Node.js app and all artifacts needed for a demo DevOps pipeline: Dockerfile, Jenkinsfile, Kubernetes manifests.


## Quick local run


1. Build docker image:
```bash
docker build -t devops-demo:local .
docker run -p 3000:3000 devops-demo:local