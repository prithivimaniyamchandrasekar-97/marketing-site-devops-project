DevOps CI/CD Project — GitHub → Jenkins → AWS EC2 (Apache)



<img width="1024" height="712" alt="Gemini_Generated_Image_2m24h22m24h22m24" src="https://github.com/user-attachments/assets/deedb8e6-99da-49e1-9c51-27c2f4ab8409" />


This project shows a **full DevOps workflow** where a frontend website (built with Vite/React) is:

- stored in **GitHub**
- built and deployed by **Jenkins**
- hosted on **AWS EC2** using **Apache**

Whenever I push code to GitHub, **Jenkins automatically builds and deploys** the latest version to the EC2 server.



 1. What This Project Does (High Level)

1. I write or update code locally.
2. I push the code to **GitHub**.
3. **GitHub Webhook** notifies **Jenkins**.
4. **Jenkins**:
   - pulls the latest code
   - runs `npm install`
   - runs `npm run build` (creates `dist/` folder)
   - copies the `dist/` contents to `/var/www/html` on EC2 over SSH
   - restarts Apache
5. The updated website is served live from **AWS EC2**.

So the whole flow is:

Git Push → Jenkins Build → Auto Deploy to EC2 → Live Website


2. Architecture Overview

text
Developer (local)
    ↓ (git push)
GitHub Repository
    ↓ (webhook)
Jenkins (CI/CD Server on EC2)
    ↓
npm install → npm run build (Vite)
    ↓
Publish over SSH
    ↓
AWS EC2 (Apache, /var/www/html)
    ↓
Users access website via EC2 Public IP


3. Technologies Used

Version Control: Git, GitHub

CI/CD: Jenkins (Freestyle job)

Cloud: AWS EC2 (Ubuntu)

Web Server: Apache

Frontend Build Tool: Node.js, npm, Vite

Deployment Method: Publish Over SSH (Jenkins plugin)

Triggering: GitHub Webhook → Jenkins




4. Step-by-Step: How I Set It Up
4.1. EC2 Server Setup

Launched an AWS EC2 instance:

OS: Ubuntu

Instance type: t2.micro

Security Group:

Port 22 → SSH

Port 80 → HTTP (for website)

Port 8080 → Jenkins UI

Connected via SSH:

ssh -i my-key.pem ubuntu@EC2_PUBLIC_IP


Installed Apache:

sudo apt update
sudo apt install apache2 -y
sudo systemctl enable apache2
sudo systemctl start apache2


Verified that http://EC2_PUBLIC_IP shows Apache default page.


4.2. Application Setup on EC2 (Manual First Deployment)

Cloned the project from GitHub into EC2:

git clone https://github.com/<username>/<repo>.git
cd <repo>


Installed Node.js (matching Vite’s required version, e.g. Node 20+).

Installed dependencies and built the app:

npm install
npm run build


Deployed build output (dist/) to Apache web root:

sudo rm -rf /var/www/html/*
sudo cp -r dist/* /var/www/html/
sudo systemctl restart apache2


Checked http://EC2_PUBLIC_IP — now it serves my website instead of Apache’s default page.

This manual deployment confirmed that:

the app builds successfully

Apache can serve the static build from dist/.

4.3. Jenkins Installation and Configuration

Installed Java and Jenkins on the same EC2 instance:

sudo apt update
sudo apt install fontconfig openjdk-17-jre -y
# Add Jenkins repo + key (from official docs), then:
sudo apt install jenkins -y
sudo systemctl enable jenkins
sudo systemctl start jenkins


Opened Jenkins in browser:

http://EC2_PUBLIC_IP:8080


Retrieved the initial admin password:

sudo cat /var/lib/jenkins/secrets/initialAdminPassword


Completed Jenkins setup:

Installed suggested plugins

Created admin user

4.4. Jenkins Plugins and Tools

In Manage Jenkins → Manage Plugins, I installed:

NodeJS Plugin

Publish Over SSH Plugin

In Manage Jenkins → Global Tool Configuration:

Added a NodeJS installation:

Name: node20 (or similar)

Version: NodeJS 20.x

Enabled “Install automatically”


4.5. SSH Setup for Deployment (Publish Over SSH)

In Manage Jenkins → Configure System → Publish over SSH:

Enabled “Publish over SSH”.

In the Key field, pasted the contents of my EC2 .pem file.

Added an SSH server:

Name: ec2-server

Hostname: EC2_PUBLIC_IP

Username: ubuntu

Remote Directory: /var/www/html

Under Advanced:

Disabled host key checking (for simplicity in this lab setup).

Clicked Test Configuration to ensure Jenkins could SSH into EC2.




5. Jenkins CI/CD Job (Freestyle Project)
5.1. Creating the Job

In Jenkins Dashboard → New Item

Selected Freestyle project

Named it: marketing-site-ci-cd (or similar)




5.2. Source Code Management (Git)

Under Source Code Management:

Selected Git

Repository URL:
https://github.com/<username>/<repo>.git

Branch:
*/main

5.3. Build Environment

Under Build Environment:

Checked:

Provide Node & npm bin/ folder to PATH

Selected: node20 (the NodeJS version configured earlier)

5.4. Build Step (Build the App)

Under Build → Add build step → Execute shell:

npm install
npm run build


This installs dependencies and generates the dist/ folder on the Jenkins server.





5.5. Post-Build Step (Deploy to EC2)

Under Post-build Actions → Send build artifacts over SSH:

SSH Server: ec2-server

Source files: dist/**

Remove prefix: dist/

Remote directory: /var/www/html

Exec command on remote host:

sudo systemctl restart apache2


This means:

Jenkins copies everything inside dist/ to /var/www/html on EC2

Then restarts Apache to serve the new build




6. GitHub Webhook (Automatic Trigger)

To make Jenkins build automatically on every push:

In Jenkins job Configure → Build Triggers:

Checked: GitHub hook trigger for GITScm polling

In GitHub repo:

Went to Settings → Webhooks → Add webhook

Payload URL:

http://EC2_PUBLIC_IP:8080/github-webhook/


Content type: application/json

Events: Just the push event

Saved the webhook.

Now, when I push new code:

GitHub sends a webhook to Jenkins

Jenkins pulls, builds, deploys, and restarts Apache

The EC2-hosted site updates automatically




7. How to Deploy Changes Now (As a Developer)

To release a new version, I just:

git add .
git commit -m "update UI text"
git push


Then:

GitHub notifies Jenkins (webhook)

Jenkins runs:

npm install

npm run build

Copies build to /var/www/html on EC2

Restarts Apache

The live website updates — no manual SSH or file upload.

8. What I Learned from This Project

How to host a website on AWS EC2 with Apache

How to set up Jenkins on Linux

How to build a Node/Vite app in a CI pipeline

How to deploy over SSH from Jenkins to a remote server

How to configure GitHub webhooks to trigger Jenkins automatically

How to think like a DevOps engineer: automate builds, deployments, and reduce manual steps



9. Possible Next Enhancements

Add HTTPS/SSL using Let’s Encrypt (Certbot)

Dockerize the application and use Jenkins to build and push Docker images

Use Terraform to automate EC2 and infrastructure creation

Add SonarQube and Trivy for code and container security scanning

Deploy behind a load balancer or to Kubernetes/ECS in the future
