# Quick Start Guide

Get the Sweet Shop Management System up and running in minutes!

## Prerequisites Check

Before you begin, make sure you have:
- [ ] Node.js 18+ installed (`node --version`)
- [ ] Python 3.10+ installed (`python --version`)
- [ ] pip installed (`pip --version`)
- [ ] Git installed (`git --version`)

## 5-Minute Setup

### Step 1: Backend Setup (2 minutes)

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On macOS/Linux:
source venv/bin/activate
# On Windows:
# venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start the server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Keep this terminal running! Your backend is now at `http://localhost:8000`

### Step 2: Frontend Setup (2 minutes)

Open a NEW terminal:

```bash
# Navigate to project root
cd /path/to/project

# Install dependencies
npm install

# Start dev server
npm run dev
```

Your frontend is now at `http://localhost:5173`

### Step 3: Create Your Account (1 minute)

1. Open http://localhost:5173
2. Click "Sign up"
3. Enter your email, password, and name
4. Click "Sign Up"
5. You're in!

## Optional: Seed Sample Data

To populate the database with sample sweets:

```bash
cd backend
source venv/bin/activate  # if not already activated
python seed_data.py
```

## Optional: Create Admin User

To test admin features:

1. Register a new account normally
2. Access your Supabase database
3. Run this SQL:
```sql
UPDATE profiles
SET is_admin = true
WHERE email = 'your-email@example.com';
```
4. Refresh the app
5. You now have admin powers!

## Testing the Application

### Backend Tests
```bash
cd backend
source venv/bin/activate
pytest
```

### Frontend Build
```bash
npm run build
```

## Troubleshooting

### Backend won't start
- Make sure virtual environment is activated
- Check `.env` file exists with correct Supabase credentials
- Verify port 8000 isn't already in use

### Frontend won't start
- Run `npm install` again
- Delete `node_modules` and run `npm install`
- Check port 5173 isn't in use

### Can't register/login
- Verify backend is running on port 8000
- Check browser console for errors
- Verify Supabase credentials in `.env` file

### Sweets not loading
- Check you're logged in
- Verify backend is running
- Check browser console and backend logs

## API Documentation

Once backend is running, visit:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## Project Structure

```
sweet-shop/
├── backend/              # FastAPI backend
│   ├── app/             # Application code
│   ├── tests/           # Test suite
│   └── requirements.txt # Python dependencies
├── src/                 # React frontend
│   ├── components/      # UI components
│   ├── contexts/        # React contexts
│   └── lib/            # Utilities
├── README.md           # Full documentation
└── package.json        # Node dependencies
```

## Next Steps

1. ✅ Browse sweets
2. ✅ Try the search and filters
3. ✅ Purchase some sweets
4. ✅ Create an admin account
5. ✅ Add/edit/delete sweets as admin
6. ✅ Test the restock feature
7. ✅ Run the test suite
8. ✅ Read the full README

## Need Help?

- 📖 Read the full [README.md](./README.md)
- 🏗️ Check [PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md)
- 💻 Review [GIT_COMMIT_GUIDE.md](./GIT_COMMIT_GUIDE.md)
- 🔍 Check browser console for errors
- 📝 Check backend logs for API errors

## Production Deployment

Ready to deploy? Check the README.md for:
- Environment variables setup
- Database migrations
- Frontend build
- Backend deployment
- Security considerations

Enjoy your Sweet Shop! 🍬
