# GlitchSerpent Multi-Page Portfolio

## Beginner Manual: GitHub Pages Public Site + Oracle Cloud DevOps Laboratory

**Purpose:** This manual lets you publish the finished multi-page website without editing source code. You will copy the complete project package into GitHub, add your PDFs, configure the contact form through browser settings, and create a private Oracle Cloud laboratory for Docker, Jenkins, Terraform, K3s, Prometheus, Grafana, and security checks.

---

## 1. Read This First

Your finished solution has **two environments**. They use the same code, but they do different jobs.

| Environment | Where it runs | What visitors can see | What it is for |
| --- | --- | --- | --- |
| **Public portfolio** | GitHub Pages | `https://glitchserpent.com` | The multi-page portfolio, Activities PDFs, and Contact form |
| **Private DevOps Lab** | Oracle Cloud Ubuntu VM | Only you, through SSH port forwarding | Docker, Jenkins, Terraform, K3s, Prometheus, Grafana, and security evidence |

> **Important:** Do not expose Jenkins, Grafana, Prometheus, or the Kubernetes API to the public internet. The manual uses SSH tunnels so you can view them safely from your own computer.

## 1A. The Exact Order to Follow

You do **not** need to edit TypeScript, CSS, Docker, Jenkins, Terraform, Kubernetes, or monitoring files. The ZIP contains the finished code. Follow this order exactly, and do not begin the next stage until the expected result is visible.

| Order | You do this | Where you do it | Expected result |
| --- | --- | --- | --- |
| 1 | Download and unzip the package | Your computer | A folder named `GlitchSerpent_GitHub_Package` |
| 2 | Back up the old site | GitHub browser | A backup branch called `before-multipage-redesign` |
| 3 | Upload the finished package | GitHub browser or GitHub Desktop | New website files appear in the repository |
| 4 | Enable the supplied Pages workflow | GitHub **Settings → Pages** | A green GitHub Actions deployment |
| 5 | Confirm the public website | Your browser | `https://glitchserpent.com` loads the new command-center Home page |
| 6 | Add activity PDFs | GitHub browser | Evidence Record cards open your real PDFs |
| 7 | Configure the contact destination | Formspree + GitHub Settings | Test message reaches `gamesdummymws@gmail.com` |
| 8 | Create the private DevOps VM | Oracle Cloud Console | Ubuntu server is `Running` and accepts SSH |
| 9 | Install each DevOps layer manually | Oracle SSH terminal | Docker, Jenkins, Terraform, K3s, Prometheus, and Grafana each have separate evidence |

> **Do not change your GoDaddy DNS records if `glitchserpent.com` currently works.** The public portfolio remains on GitHub Pages. Oracle Cloud is only for the private DevOps laboratory.

## 1B. What You Will See After Each Hosting Stage

| Page or tool | What it will look like | When it becomes available |
| --- | --- | --- |
| Home page | Command-center home page with a glowing serpent, eight DevOps tool tiles, system card, and compact contact form | Immediately after the GitHub Pages deployment is green |
| Activities page | Six archival evidence records; each opens the matching PDF you upload | After you upload `activity-01.pdf` through `activity-06.pdf` |
| DevOps Lab page | Architecture, tool responsibilities, expected Jenkins pipeline stages, and illustrative Grafana chart panels | Immediately after public deployment; panels explain the private lab |
| Jenkins dashboard | A real Jenkins pipeline with checkout, build, smoke test, and security handoff stages | After you install Jenkins on Oracle and click **Build Now** |
| Grafana dashboard | Live K3s laboratory metrics, privately visible through SSH port forwarding | After the monitoring stack is running on Oracle |

Oracle’s documentation describes Always Free compute as free-eligible resources in the tenancy’s **home region**, subject to available capacity and usage limits. The current Always Free allowance includes either small AMD micro resources or Arm A1 resources equivalent to **2 OCPUs and 12 GB memory**, plus 200 GB total block storage. Idle Always Free instances can be reclaimed under Oracle’s published rules, so keep copies of your code and screenshots in GitHub. [1]

## 2. Choose Your Hosting Pattern

You asked for Oracle Cloud and the full DevOps toolchain, so this guide continues with **Option A**. The comparison is still useful before you begin.

| Approach | Trade-offs | Cost | Setup complexity |
| --- | --- | --- | --- |
| **A. GitHub Pages + private Oracle Lab** | Keeps the public site free and simple; Oracle is used honestly for the DevOps tools. Jenkins/Grafana remain private. | GitHub Pages is free for this static site; Oracle resources are free-eligible only within current Always Free limits and capacity. | Medium |
| **B. Put public site and lab on Oracle** | More server administration, firewall, TLS, reverse proxy, and domain changes. It adds risk without improving a static portfolio very much. | May fit within current free eligibility, but exceeding limits can create charges. | High |
| **C. GitHub Pages + local lab** | No cloud server, but your computer must stay on whenever you want Jenkins, Kubernetes, or Grafana to be available. | $0 | Low |

---

# Part A — Publish the Finished Multi-Page Website

## Step 1: Download and Unzip the Complete Package

1. Download the attachment named **`GlitchSerpent_GitHub_Package.zip`** from this task.
2. On your computer, right-click the ZIP file and choose **Extract All**.
3. Open the extracted folder. You should see files and folders similar to this:

```text
client/
infra/
k8s/
monitoring/
ops/
.github/
Dockerfile
Jenkinsfile
package.json
README.md
```

Do **not** open or edit TypeScript, CSS, or YAML files. This package is already complete.

## Step 2: Make a Safe Backup of Your Current GitHub Website

1. Open [github.com/rakhiltpdxb-glitch/glitchserpent-site](https://github.com/rakhiltpdxb-glitch/glitchserpent-site).
2. Click the branch selector that says **main**.
3. Type `before-multipage-redesign`.
4. Click **Create branch: before-multipage-redesign from main**.
5. Return to the branch selector and choose **main** again.

You now have a backup branch. If anything goes wrong, you can return to it.

## Step 3: Replace the Repository Contents Without Editing Code

1. In the GitHub repository, click **Code**.
2. Click **Add file** → **Upload files**.
3. Drag everything *inside* your extracted package folder into the GitHub upload area. Upload `.github`, `client`, `infra`, `k8s`, `monitoring`, `ops`, and all root files.
4. If GitHub asks whether to replace files, accept the replacement.
5. In the **Commit changes** box, type:

```text
Publish GlitchSerpent multi-page DevOps portfolio
```

6. Make sure **Commit directly to the main branch** is selected.
7. Click **Commit changes**.

> If GitHub’s browser upload does not accept hidden folders such as `.github`, use the GitHub Desktop upload method in **Step 4**. The `.github/workflows/pages.yml` file is essential because it publishes the website automatically.

## Step 4: Recommended Alternative — Upload With GitHub Desktop

This method is easier if you are uploading many files.

1. Install [GitHub Desktop](https://desktop.github.com/).
2. Sign in using the same GitHub account.
3. Click **File** → **Clone repository**.
4. Choose `rakhiltpdxb-glitch/glitchserpent-site`.
5. Choose a local folder and click **Clone**.
6. Open the cloned folder in File Explorer.
7. Delete the old website files, but **do not delete the `.git` folder**.
8. Copy everything from the extracted package into the cloned folder.
9. Return to GitHub Desktop. You will see the file changes.
10. Enter this summary:

```text
Publish multi-page GlitchSerpent portfolio
```

11. Click **Commit to main**.
12. Click **Push origin**.

## Step 5: Enable GitHub Pages Deployment

The supplied workflow builds the React project and deploys the output with GitHub Pages Actions. GitHub’s current documentation requires Pages write and ID-token permissions in the deployment job; the project workflow already contains them. [2]

1. Open your GitHub repository.
2. Click **Settings**.
3. In the left sidebar, click **Pages**.
4. Under **Build and deployment**, select **GitHub Actions**.
5. Under **Custom domain**, enter:

```text
glitchserpent.com
```

6. Click **Save**.
7. Enable **Enforce HTTPS** when GitHub makes it available.
8. Click the **Actions** tab at the top of the repository.
9. Click the newest **GlitchSerpent Pages CI** workflow run.
10. Wait until both **validate** and **deploy** show green check marks.

### What success looks like

| Check | Expected result |
| --- | --- |
| GitHub Actions | A green workflow run with `validate` and `deploy` jobs |
| GitHub Pages setting | The custom domain shows as configured |
| Public website | `https://glitchserpent.com` shows Home, About, Skills, Projects, Activities, DevOps Lab, and Contact pages |
| Direct page link | `https://glitchserpent.com/activities` opens after a refresh |

Keep the existing GoDaddy DNS records while the domain is working. GitHub Pages uses the existing `CNAME` file included in the package. Change GoDaddy only if GitHub Pages says your domain is not verified. [3]

---

# Part B — Add Activities PDFs Without Editing Code

## Step 6: Prepare Your PDF Names

Rename your own PDF files on your computer to any of the following exact names:

```text
activity-01.pdf
activity-02.pdf
activity-03.pdf
activity-04.pdf
activity-05.pdf
activity-06.pdf
```

For example, you could rename a certificate file to `activity-01.pdf`. The public Activities page will display it as **Evidence Record 01**. The website deliberately does not invent document titles or claim achievements that are not in your real PDF.

## Step 7: Upload Your PDFs in GitHub

1. Open the GitHub repository.
2. Open the folder `client` → `public` → `activities`.
3. Click **Add file** → **Upload files**.
4. Drag one or more renamed PDF files into the upload area.
5. Enter a commit message such as:

```text
Add activity evidence PDFs
```

6. Click **Commit changes**.
7. Wait for GitHub Actions to complete.
8. Open `https://glitchserpent.com/activities`.
9. Click **Open record** on the matching Evidence Record card.

---

# Part C — Configure the Contact Form Through Settings

## Step 8: Create a Formspree Form

GitHub Pages is static hosting, so it cannot send email by itself. Formspree receives the form submission and forwards it to the inbox you configure.

1. Open [Formspree](https://formspree.io/).
2. Create an account using `gamesdummymws@gmail.com`.
3. Click **New Form**.
4. Set the destination email to `gamesdummymws@gmail.com`.
5. Finish the verification email that Formspree sends you.
6. Copy the endpoint. It looks similar to:

```text
https://formspree.io/f/abcdwxyz
```

## Step 9: Add the Endpoint in GitHub Settings

You do not edit code. The workflow reads this setting when it builds the public site.

1. Open your GitHub repository.
2. Click **Settings**.
3. Open **Secrets and variables** → **Actions**.
4. Click **New repository secret**.
5. In **Name**, enter exactly:

```text
FORMSPREE_ENDPOINT
```

6. In **Secret**, paste your complete Formspree endpoint.
7. Click **Add secret**.
8. Click **Actions**.
9. Open the latest **GlitchSerpent Pages CI** workflow.
10. Click **Re-run all jobs**.
11. When it is green, open `https://glitchserpent.com/contact` and submit a test message.

The Formspree endpoint is used by the browser at build time, so it is not a password. Storing it in GitHub Settings keeps the no-code-edit workflow simple and avoids placing the endpoint directly in the source file.

---

# Part D — Create the Oracle Cloud DevOps Laboratory

## Step 10: Create or Sign In to Oracle Cloud

1. Open [Oracle Cloud Free Tier](https://www.oracle.com/cloud/free/).
2. Create an account or sign in.
3. Record your **home region**. Always Free compute must be created in the home region. [1]
4. In the Oracle Cloud Console, click the **Navigation menu** in the top-left corner.
5. Click **Compute** → **Instances**.
6. Click **Create instance**.

Oracle’s current instance guide uses this Console route: **Compute → Instances → Create instance**. It supports Linux images, SSH keys, and selectable VM shapes. [4]

## Step 11: Fill in the Instance Form

Use these choices as a beginner baseline:

| Console area | Choose this |
| --- | --- |
| Name | `glitchserpent-devops-lab` |
| Image | **Ubuntu** LTS, if shown as supported for the selected shape |
| Shape | **VM.Standard.A1.Flex** only when the Console labels it **Always Free-eligible** |
| CPU and memory | Start with the maximum available Always Free allocation you are comfortable using; K3s monitoring needs more memory than a simple website test |
| Networking | Use a public subnet and assign a public IPv4 address so you can SSH to it |
| SSH keys | Upload your public SSH key from Step 12 |

If the Console shows **Out of host capacity**, do not pay to continue. Try a different availability domain, wait, or try later. Oracle documents this as a temporary lack of Always Free shape capacity. [1]

## Step 12: Create an SSH Key on Your Computer

### Windows PowerShell

Open **PowerShell** and type:

```powershell
ssh-keygen -t ed25519 -C "rakhil-glitchserpent"
Get-Content $HOME\.ssh\id_ed25519.pub
```

When asked for a file name, press **Enter**. When asked for a passphrase, you may enter one or press Enter to skip it. Copy the line shown by the second command.

### macOS or Linux

Open **Terminal** and type:

```bash
ssh-keygen -t ed25519 -C "rakhil-glitchserpent"
cat ~/.ssh/id_ed25519.pub
```

Copy the displayed line beginning with `ssh-ed25519`.

Return to Oracle Cloud. In the **Add SSH keys** area, choose **Paste public keys**, paste the line, and click **Create**.

> Never upload, email, commit, or share the private key file named `id_ed25519`. Only the `.pub` file is public.

## Step 13: Record the Public IP and Connect

1. Wait until the instance status says **Running**.
2. Click the instance name.
3. Copy the **Public IPv4 address**.
4. On your computer, use this command. Replace `YOUR_PUBLIC_IP`.

```bash
ssh -i ~/.ssh/id_ed25519 ubuntu@YOUR_PUBLIC_IP
```

On Windows PowerShell, the same command works. Type `yes` when SSH asks whether to trust the server fingerprint.

### Expected output

You should see an Ubuntu welcome message and a prompt similar to:

```text
ubuntu@glitchserpent-devops-lab:~$
```

## Step 14: Lock Down the Cloud Firewall Before Installing Tools

Oracle security lists and network security groups act as virtual firewalls. Oracle recommends network security groups over security lists for new configuration. [5]

### In the Oracle Console

1. Open **Networking** → **Virtual cloud networks**.
2. Click the VCN used by your new instance.
3. Click **Network Security Groups** in the left menu.
4. Click **Create Network Security Group**.
5. Name it `glitchserpent-private-lab`.
6. Add one ingress rule:

| Field | Value |
| --- | --- |
| Direction | Ingress |
| Source type | CIDR |
| Source CIDR | Your own public IP followed by `/32` |
| IP protocol | TCP |
| Destination port | `22` |
| Description | `SSH from my computer only` |

7. Attach the group to the VM’s primary VNIC in the instance networking details.
8. Do **not** create public firewall rules for 8080, 3000, 9090, 6443, or 50000.

### In the Ubuntu terminal

Run the following commands:

```bash
sudo apt update
sudo apt upgrade -y
sudo apt install -y ca-certificates curl git ufw unzip
sudo ufw allow OpenSSH
sudo ufw enable
sudo ufw status verbose
```

The result should show SSH allowed and the firewall active.

---

# Part E — Docker and Jenkins

## Step 15: Install Docker Manually

In the Oracle Ubuntu terminal, type:

```bash
sudo apt install -y docker.io
sudo systemctl enable --now docker
sudo usermod -aG docker $USER
exit
```

The `exit` command closes the SSH session. Connect again using the command from Step 13, then verify Docker:

```bash
docker run hello-world
docker --version
```

### Expected output

Docker should print a welcome message and a version number. Jenkins documents Docker as a supported way to run its official controller image. [6]

## Step 16: Clone Your Published GitHub Repository onto Oracle

In the Oracle SSH terminal, type:

```bash
git clone https://github.com/rakhiltpdxb-glitch/glitchserpent-site.git
cd glitchserpent-site
git status
```

If your repository name is different, replace the URL with the URL displayed by GitHub’s green **Code** button.

## Step 17: Build and Test the Website Container

In the `glitchserpent-site` folder, run:

```bash
docker build -t glitchserpent-multipage:dev .
docker run -d --name glitchserpent-docker-test --restart unless-stopped -p 127.0.0.1:8082:80 glitchserpent-multipage:dev
curl -I http://127.0.0.1:8082
```

You should see `HTTP/1.1 200 OK`.

To view this private Docker site from your own computer, open a **second local terminal** and run:

```bash
ssh -i ~/.ssh/id_ed25519 -L 8082:127.0.0.1:8082 ubuntu@YOUR_PUBLIC_IP
```

Keep the terminal open, then open `http://localhost:8082` in your browser.

## Step 18: Start the Jenkins Learning Pipeline

Jenkins should remain private. This project uses a personal-lab configuration in which Jenkins is bound to `127.0.0.1` and viewed through SSH port forwarding. The Jenkins documentation’s Docker guide explains its official image and Docker-based setup patterns. [6]

In the Oracle SSH terminal:

```bash
cd ~/glitchserpent-site/ops/jenkins
docker build -t glitchserpent-jenkins:dev .
docker volume create jenkins_home
docker run -d \
  --name glitchserpent-jenkins \
  --restart unless-stopped \
  --user root \
  -p 127.0.0.1:8081:8080 \
  -v jenkins_home:/var/jenkins_home \
  -v /var/run/docker.sock:/var/run/docker.sock \
  glitchserpent-jenkins:dev
docker exec glitchserpent-jenkins cat /var/jenkins_home/secrets/initialAdminPassword
```

Copy the long password shown by the last command.

### Open Jenkins safely

On your **local computer**, open a new terminal:

```bash
ssh -i ~/.ssh/id_ed25519 -L 8081:127.0.0.1:8081 ubuntu@YOUR_PUBLIC_IP
```

Then open `http://localhost:8081` in your browser.

1. Paste the password.
2. Click **Install suggested plugins**.
3. Create your Jenkins administrator account.
4. Click **New Item**.
5. Name it `GlitchSerpent-CI`.
6. Choose **Pipeline** → **OK**.
7. Under **Pipeline**, set **Definition** to **Pipeline script from SCM**.
8. Choose **Git**.
9. Paste:

```text
https://github.com/rakhiltpdxb-glitch/glitchserpent-site.git
```

10. Set Branch Specifier to `*/main`.
11. Set Script Path to `Jenkinsfile`.
12. Click **Save**.
13. Click **Build Now**.
14. Open **Console Output**.

### Expected Jenkins result

The stages should complete in this order:

```text
Checkout
Validate source
Build image
Smoke test
Security check handoff
```

The final line should say:

```text
GlitchSerpent image validation passed.
```

> The `--user root` and Docker socket mount are appropriate only for this private, personal learning VM. Do not copy this configuration into a shared company Jenkins server.

---

# Part F — Terraform Infrastructure as Code

## Step 19: Install Terraform

In the Oracle SSH terminal, run:

```bash
wget -O- https://apt.releases.hashicorp.com/gpg | sudo gpg --dearmor -o /usr/share/keyrings/hashicorp-archive-keyring.gpg
echo "deb [signed-by=/usr/share/keyrings/hashicorp-archive-keyring.gpg] https://apt.releases.hashicorp.com $(. /etc/os-release && echo \"$VERSION_CODENAME\") main" | sudo tee /etc/apt/sources.list.d/hashicorp.list
sudo apt update
sudo apt install -y terraform
terraform --version
```

## Step 20: Run Terraform Manually

Terraform’s Docker provider uses the Docker API to manage images and containers. The project’s `infra/terraform/main.tf` uses it only for the laboratory container, not for GitHub Pages. [7]

Run:

```bash
cd ~/glitchserpent-site/infra/terraform
terraform init
terraform fmt
terraform validate
terraform plan
terraform apply
```

When Terraform asks for confirmation, type:

```text
yes
```

Then verify:

```bash
curl -I http://127.0.0.1:8082
terraform state list
```

When you finish experimenting, remove only the Terraform-managed container with:

```bash
terraform destroy
```

Type `yes` when prompted.

---

# Part G — K3s Kubernetes and Monitoring

## Step 21: Install K3s

K3s provides an install script that creates a single-node Kubernetes cluster with the control plane, kubelet, container runtime, and a kubeconfig file. It also configures the service to restart after a reboot or crash. [8]

In the Oracle SSH terminal, run:

```bash
curl -sfL https://get.k3s.io | sh -
sudo k3s kubectl get nodes
```

### Expected output

The node should show the status `Ready`.

## Step 22: Import Your Website Image into K3s

K3s uses its own container runtime. Import the image manually:

```bash
cd ~/glitchserpent-site
docker build -t glitchserpent-multipage:dev .
docker save glitchserpent-multipage:dev -o /tmp/glitchserpent-multipage.tar
sudo k3s ctr images import /tmp/glitchserpent-multipage.tar
sudo k3s ctr images list | grep glitchserpent
```

## Step 23: Deploy Two Website Replicas

Run:

```bash
cd ~/glitchserpent-site
sudo k3s kubectl apply -f k8s/glitchserpent.yaml
sudo k3s kubectl get deployment
sudo k3s kubectl get pods -o wide
sudo k3s kubectl get service
```

Expected result: the deployment should show `2/2` ready replicas.

To view it privately:

```bash
sudo k3s kubectl port-forward service/glitchserpent-web 8083:80 --address 127.0.0.1
```

On your local computer, create a second tunnel:

```bash
ssh -i ~/.ssh/id_ed25519 -L 8083:127.0.0.1:8083 ubuntu@YOUR_PUBLIC_IP
```

Open `http://localhost:8083`.

### Test self-healing

In the Oracle terminal, run:

```bash
sudo k3s kubectl get pods
sudo k3s kubectl delete pod PASTE_ONE_POD_NAME_HERE
sudo k3s kubectl get pods -w
```

K3s should create a replacement pod. Press `Ctrl+C` to stop watching.

## Step 24: Install Helm and the Monitoring Stack

Install Helm:

```bash
curl https://baltocdn.com/helm/signing.asc | sudo gpg --dearmor -o /usr/share/keyrings/helm.gpg
sudo apt-get install -y apt-transport-https
echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/helm.gpg] https://baltocdn.com/helm/stable/debian/ all main" | sudo tee /etc/apt/sources.list.d/helm-stable-debian.list
sudo apt-get update
sudo apt-get install -y helm
helm version
```

Install the monitoring components:

```bash
helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm repo update
sudo k3s kubectl create namespace monitoring
helm install monitoring prometheus-community/kube-prometheus-stack --namespace monitoring
sudo k3s kubectl get pods -n monitoring
```

Wait until the main pods show `Running`. If the VM has insufficient free memory, remove the chart with `helm uninstall monitoring --namespace monitoring`, stop there, and keep the Docker/Jenkins/Terraform/K3s evidence. Do not resize into a paid Oracle shape unless you deliberately choose to do so.

## Step 25: Open Grafana and Prometheus Privately

In the Oracle terminal, retrieve the Grafana password:

```bash
sudo k3s kubectl get secret -n monitoring monitoring-grafana -o jsonpath="{.data.admin-password}" | base64 --decode; echo
```

Start the private Grafana port-forward:

```bash
sudo k3s kubectl -n monitoring port-forward svc/monitoring-grafana 3000:80 --address 127.0.0.1
```

From your local computer, make the SSH tunnel:

```bash
ssh -i ~/.ssh/id_ed25519 -L 3000:127.0.0.1:3000 ubuntu@YOUR_PUBLIC_IP
```

Open `http://localhost:3000`. Sign in with:

```text
Username: admin
Password: the value you copied
```

For Prometheus, find the service name:

```bash
sudo k3s kubectl get services -n monitoring | grep prometheus
```

Then use its exact service name in this command, keeping it private:

```bash
sudo k3s kubectl -n monitoring port-forward svc/PASTE_PROMETHEUS_SERVICE_NAME_HERE 9090:9090 --address 127.0.0.1
```

From your local computer:

```bash
ssh -i ~/.ssh/id_ed25519 -L 9090:127.0.0.1:9090 ubuntu@YOUR_PUBLIC_IP
```

Open `http://localhost:9090`.

---

# Part H — Security and Evidence

## Step 26: Review Security Controls

The project’s GitHub workflow runs a Trivy filesystem scan. In GitHub, open the **Actions** tab and review the `Scan filesystem with Trivy` step after each push.

Also use the repository’s **Security** tab:

1. Open **Security**.
2. Open **Secret scanning** and enable available options.
3. Open **Dependabot** and enable available options.
4. Never commit `.env`, `.pem`, `.key`, `id_ed25519`, or Terraform state files.

## Step 27: Capture Your Evidence

Create a folder on your computer called `glitchserpent-evidence`. Save the following screenshots:

| Screenshot | What it proves |
| --- | --- |
| Home page | Multi-page portfolio visual design |
| Activities page with your PDF | Real activity evidence collection |
| GitHub Actions green workflow | CI validation and deployment |
| Jenkins Console Output | Traditional CI pipeline build and smoke test |
| `terraform apply` result | Infrastructure as Code |
| `kubectl get pods` with two replicas | Kubernetes deployment |
| Grafana dashboard | Operational monitoring |
| Prometheus target page | Metrics collection |
| Trivy workflow output | Security scanning |

---

# Part I — Final Completion Checklist

| Layer | Verification |
| --- | --- |
| Multi-page site | Home, About, Skills, Projects, Activities, DevOps Lab, Contact all load |
| GitHub Pages | Workflow is green and `glitchserpent.com` opens over HTTPS |
| Contact form | Test email arrives in `gamesdummymws@gmail.com` |
| Activities | At least one of your real PDFs opens from an Evidence Record card |
| Docker | `curl -I http://127.0.0.1:8082` shows HTTP 200 |
| Jenkins | Manual **Build Now** completes successfully |
| Terraform | `terraform state list` shows the image and container resources |
| K3s | `sudo k3s kubectl get pods` shows two website pods |
| Prometheus/Grafana | Both are reachable only through SSH tunnels |
| Security | No credentials are committed and the Actions scan is reviewed |

---

# Troubleshooting

## GitHub Pages shows a blank page

Open **Actions** and read the first red error. Most commonly, a required package file was not uploaded. Re-upload the whole package, especially `package.json`, `pnpm-lock.yaml`, `client`, and `.github/workflows/pages.yml`.

## The contact form says it needs configuration

Open **Settings → Secrets and variables → Actions**. Confirm the secret name is exactly `FORMSPREE_ENDPOINT`, the value begins with `https://formspree.io/f/`, and re-run the workflow after adding it.

## Oracle cannot create the A1 instance

This is often an Always Free capacity issue. Try a different availability domain, wait, or try another time. Do not select a paid shape unless you have reviewed the cost and deliberately accept it. [1]

## Jenkins page does not open

On Oracle, run:

```bash
docker ps
docker logs glitchserpent-jenkins --tail 50
```

Confirm the SSH tunnel terminal remains open, then revisit `http://localhost:8081`.

## K3s pods show `ImagePullBackOff`

Rebuild and import the image, then restart the pods:

```bash
cd ~/glitchserpent-site
docker build -t glitchserpent-multipage:dev .
docker save glitchserpent-multipage:dev -o /tmp/glitchserpent-multipage.tar
sudo k3s ctr images import /tmp/glitchserpent-multipage.tar
sudo k3s kubectl delete pods -l app=glitchserpent-web
```

## Grafana pods do not start

Check available memory:

```bash
free -h
sudo k3s kubectl get pods -n monitoring
```

If memory is too low, remove the monitoring stack and keep the rest of the lab working:

```bash
helm uninstall monitoring --namespace monitoring
```

---

# Reference Links

[1]: https://docs.oracle.com/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm "Oracle Cloud Infrastructure: Always Free Resources"

[2]: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages "GitHub Docs: Using custom workflows with GitHub Pages"

[3]: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site "GitHub Docs: Managing a custom domain for GitHub Pages"

[4]: https://docs.oracle.com/iaas/Content/Compute/Tasks/launchinginstance.htm "Oracle Cloud Infrastructure: Creating an Instance"

[5]: https://docs.oracle.com/iaas/Content/Network/Concepts/securitylists.htm "Oracle Cloud Infrastructure: Security Lists"

[6]: https://www.jenkins.io/doc/book/installing/docker/ "Jenkins Documentation: Docker"

[7]: https://registry.terraform.io/providers/kreuzwerker/docker/latest/docs "Terraform Registry: Docker Provider"

[8]: https://docs.k3s.io/quick-start "K3s Documentation: Quick Start"
