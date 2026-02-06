☁️ AWS DEPLOYMENT (EC2 SIMPLE)
1️⃣ Launch EC2 (Amazon Linux)

Open ports: 22, 8000, 5173

2️⃣ Install Docker
sudo yum install docker -y
sudo service docker start
sudo usermod -aG docker ec2-user

3️⃣ Deploy
git clone your-repo
cd betting-platform
docker-compose up --build -d

Sanity Check

From frontend/:

npm install
npm run dev


Then open:

http://localhost:5173


If you see Betting Dashboard, you’re good 👌