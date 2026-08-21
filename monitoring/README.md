# Monitoring lab

After K3s is working, run these commands on the Oracle Cloud lab host:

```bash
helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm repo update
kubectl create namespace monitoring
helm install monitoring prometheus-community/kube-prometheus-stack --namespace monitoring
kubectl get pods -n monitoring
```

Keep Prometheus and Grafana private. Use SSH port forwarding from your own computer to inspect them instead of opening their ports to the internet.
