DevOps CI/CD Project — GitHub → Jenkins → AWS EC2 (Apache)



<img width="1024" height="712" alt="Gemini_Generated_Image_2m24h22m24h22m24" src="https://github.com/user-attachments/assets/deedb8e6-99da-49e1-9c51-27c2f4ab8409" />


I built a complete CI/CD pipeline that automatically deploys my website to an AWS server whenever I push code to GitHub.
Here is how I did it, step by step — in simple language.

🧱 Step 1 — Manual Deployment on EC2 (first time)

Before automating anything, I deployed the website manually to make sure it works on AWS.

I launched an EC2 Ubuntu server and installed Apache to host websites.

I cloned my GitHub project into EC2:

git clone <repo>
cd <repo>


I installed Node.js and built the project:

npm install
npm run build


The build output was created inside the dist folder.

I deployed it by copying dist/ to Apache’s folder:

sudo rm -rf /var/www/html/*
sudo cp -r dist/* /var/www/html/
sudo systemctl restart apache2


The website loaded successfully using:

http://EC2_PUBLIC_IP


📌 This confirmed that my application builds correctly and Apache can host it.

⚙️ Step 2 — Installing Jenkins for Automation

Next, I installed Jenkins on the same EC2 server.

Installed Java & Jenkins:

sudo apt update
sudo apt install openjdk-17-jre -y
sudo apt install jenkins -y


Opened Jenkins in browser:

http://EC2_PUBLIC_IP:8080


Logged in using the initial password from:

sudo cat /var/lib/jenkins/secrets/initialAdminPassword


Installed suggested plugins and created an admin user.

🔌 Step 3 — Jenkins Setup for Node & Deployment

To make Jenkins build and deploy my project:

Installed two plugins:

NodeJS Plugin

Publish Over SSH Plugin

Configured NodeJS inside Jenkins (Node 20 for Vite builds).

Added my EC2 SSH details in Publish Over SSH:

Pasted the .pem key directly into Jenkins

Added server: hostname, username (ubuntu), and path /var/www/html

Tested connection → success 🎉

Now Jenkins had:
🔹 Node to build the site
🔹 SSH access to copy files to EC2

🤖 Step 4 — Creating the CI/CD Pipeline (Freestyle Job)

Next, I created a Jenkins job that does everything automatically.

Jenkins job actions:

Pull latest code from GitHub

Run npm install

Run npm run build

Copy the dist/ build folder to EC2

Restart Apache

So every build = fresh deployment.

🔔 Step 5 — GitHub Webhook (Auto Trigger)

To avoid clicking “Build Now”, I added a webhook:

In GitHub:

Settings → Webhooks → Add Webhook
Payload URL: http://EC2_PUBLIC_IP:8080/github-webhook/


This means:

➡ When I push to GitHub → GitHub notifies Jenkins → Jenkins deploys automatically.

No manual work needed anymore.

🟢 Final Result — Zero-Touch Deployment

Now I just do:

git add .
git commit -m "update website"
git push


And within seconds:

✔ Jenkins builds
✔ Jenkins deploys to EC2
✔ Apache serves the latest website

💡 Website updates completely automatically — no SSH, no ZIP upload, no manual steps.

💪 What I learned from this project

Deploying a website on AWS EC2 with Apache

Setting up Jenkins for CI/CD automation

Using Node + npm + Vite in a pipeline

Automating deployments via SSH

Using GitHub Webhooks to trigger CI/CD

Thinking like a DevOps engineer: Automate everything

🚀 Future improvements I can add
Stage	Upgrade
Next	Dockerize the application and deploy via Jenkins
Later	Provision EC2 / networking using Terraform
Security	Add SonarQube + Trivy scans
Scaling	Move to ECS / Kubernetes
