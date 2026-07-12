🚍 TransitOps
TransitOps is a smart transport operations platform designed to streamline fleet management, driver operations, trip scheduling, maintenance tracking, fuel management, and operational analytics through a modern web application with role-based access control.

🚀 Tech Stack
Frontend
Next.js 16 (App Router)
TypeScript
Tailwind CSS v4
React Query (TanStack Query)
React Hook Form
Zod
Radix UI
Backend
FastAPI
Python 3.12
SQLAlchemy 2
Pydantic v2
Alembic
JWT Authentication
Database
PostgreSQL 16 (Docker)
📁 Project Structure
TransitOps/
│
├── backend/
│   ├── app/
│   │   ├── api/routes/
│   │   ├── core/
│   │   ├── db.py
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── scripts/
│   │   └── main.py
│   │
│   ├── alembic/
│   ├── tests/
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/
│   ├── app/
│   │   ├── (auth)/
│   │   └── dashboard/
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   ├── public/
│   ├── package.json
│   └── tsconfig.json
│
├── docker-compose.yml
├── .gitignore
└── README.md
✨ Features
Secure JWT Authentication
Role-Based Access Control
Fleet Management
Driver Management
Trip Scheduling
Vehicle Maintenance
Fuel & Expense Tracking
Dashboard Analytics
Reports & Data Export
Responsive UI
👥 User Roles
TransitOps currently supports four user roles:

🚚 Driver
🚛 Fleet Manager
🛡 Safety Officer
💰 Financial Analyst
⚙ Prerequisites
Before running the project, install:

Docker Desktop
Python 3.12+
Node.js 18+
npm
🛠 Installation
1. Clone the Repository
git clone <repository-url>
cd TransitOps
2. Configure Environment Variables
Backend
Copy the example environment file:

cp backend/.env.example backend/.env
Update the values if necessary.

DATABASE_URL=postgresql://app:app@localhost:5432/odoo_db

JWT_SECRET_KEY=replace_with_secure_secret

ALGORITHM=HS256

ACCESS_TOKEN_EXPIRE_MINUTES=30
Frontend
Create:

frontend/.env.local
Add:

NEXT_PUBLIC_API_URL=http://localhost:8000
🐳 Start PostgreSQL
From the project root:

docker compose up -d
⚙ Backend Setup
Navigate to the backend:

cd backend
Create a virtual environment:

python -m venv .venv
Activate it.

Windows
.venv\Scripts\activate
Linux / macOS
source .venv/bin/activate
Install dependencies:

pip install --upgrade pip

pip install -r requirements.txt
Run database migrations:

alembic upgrade head
(Optional) Seed demo data:

python -m app.scripts.seed
💻 Frontend Setup
Navigate to the frontend:

cd frontend
Install dependencies:

npm install
▶ Running the Application
Step 1
Start PostgreSQL

docker compose up -d
Step 2
Start the backend

cd backend

uvicorn app.main:app --reload
Step 3
Start the frontend

cd frontend

npm run dev
🌐 Application URLs
Service	URL
Frontend	http://localhost:3000
Backend API	http://localhost:8000
Swagger UI	http://localhost:8000/docs
Health Check	http://localhost:8000/health
📚 API Modules
Module	Endpoint
Authentication	/login, /token, /me
Vehicles	/vehicle
Drivers	/drivers
Trips	/trips
Maintenance	/maintenance
Fuel Logs	/fuel_logs
Expenses	/expenses
Dashboard	/dashboard
Analytics	/analytics/*
Reports	/reports/export/vehicles
🗄 Database Migrations
Apply migrations:

alembic upgrade head
Create a migration:

alembic revision --autogenerate -m "migration_name"
Rollback:

alembic downgrade -1
🧪 Testing
Backend
cd backend

pytest

ruff format app

ruff check app
Frontend
cd frontend

npm run lint

npm run build
🔧 Troubleshooting
PostgreSQL Port Already in Use
Stop the local PostgreSQL service or change the Docker port mapping.

Backend Connection Error
Verify:

Docker is running
PostgreSQL container is healthy
DATABASE_URL is correct
Frontend Cannot Connect to Backend
Ensure:

NEXT_PUBLIC_API_URL=http://localhost:8000
and verify the backend is running.

Missing Dependencies
Backend

pip install -r requirements.txt
Frontend

npm install
🤝 Contributing
Fork the repository.
Create a feature branch.
git checkout -b feat/your-feature
Commit your changes.
git commit -m "Add new feature"
Push the branch.
git push origin feat/your-feature
Open a Pull Request.
📄 License
This project is intended for educational and academic purposes.
