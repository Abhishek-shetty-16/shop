#!/bin/bash

echo "🍬 Sweet Shop Management System - Setup Verification"
echo "===================================================="
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check functions
check_command() {
    if command -v $1 &> /dev/null; then
        echo -e "${GREEN}✓${NC} $1 is installed ($($1 --version 2>&1 | head -n 1))"
        return 0
    else
        echo -e "${RED}✗${NC} $1 is not installed"
        return 1
    fi
}

check_file() {
    if [ -f "$1" ]; then
        echo -e "${GREEN}✓${NC} $1 exists"
        return 0
    else
        echo -e "${RED}✗${NC} $1 is missing"
        return 1
    fi
}

check_directory() {
    if [ -d "$1" ]; then
        echo -e "${GREEN}✓${NC} $1 exists"
        return 0
    else
        echo -e "${RED}✗${NC} $1 is missing"
        return 1
    fi
}

echo "1. Checking Prerequisites..."
echo "----------------------------"
check_command node
check_command npm
check_command python
check_command pip
echo ""

echo "2. Checking Project Structure..."
echo "---------------------------------"
check_directory "backend"
check_directory "backend/app"
check_directory "backend/tests"
check_directory "src"
check_directory "src/components"
check_directory "src/contexts"
check_directory "src/lib"
echo ""

echo "3. Checking Configuration Files..."
echo "-----------------------------------"
check_file ".env"
check_file "backend/.env"
check_file "backend/requirements.txt"
check_file "package.json"
check_file "README.md"
echo ""

echo "4. Checking Backend Files..."
echo "-----------------------------"
check_file "backend/app/main.py"
check_file "backend/app/config.py"
check_file "backend/app/database.py"
check_file "backend/app/api/auth.py"
check_file "backend/app/api/sweets.py"
check_file "backend/app/services/auth_service.py"
check_file "backend/app/services/sweet_service.py"
check_file "backend/tests/test_auth.py"
check_file "backend/tests/test_sweets.py"
echo ""

echo "5. Checking Frontend Files..."
echo "------------------------------"
check_file "src/App.tsx"
check_file "src/main.tsx"
check_file "src/components/Dashboard.tsx"
check_file "src/components/Login.tsx"
check_file "src/components/Register.tsx"
check_file "src/components/SweetCard.tsx"
check_file "src/components/SweetModal.tsx"
check_file "src/components/SearchBar.tsx"
check_file "src/contexts/AuthContext.tsx"
check_file "src/lib/api.ts"
check_file "src/lib/supabase.ts"
echo ""

echo "6. Checking Dependencies..."
echo "---------------------------"
if [ -d "node_modules" ]; then
    echo -e "${GREEN}✓${NC} Frontend dependencies installed"
else
    echo -e "${YELLOW}⚠${NC} Frontend dependencies not installed. Run: npm install"
fi

if [ -d "backend/venv" ]; then
    echo -e "${GREEN}✓${NC} Backend virtual environment exists"
else
    echo -e "${YELLOW}⚠${NC} Backend virtual environment not found. Run: cd backend && python -m venv venv"
fi
echo ""

echo "7. Checking Environment Variables..."
echo "-------------------------------------"
if grep -q "VITE_SUPABASE_URL" .env; then
    echo -e "${GREEN}✓${NC} VITE_SUPABASE_URL found in .env"
else
    echo -e "${RED}✗${NC} VITE_SUPABASE_URL missing in .env"
fi

if grep -q "VITE_SUPABASE_ANON_KEY" .env; then
    echo -e "${GREEN}✓${NC} VITE_SUPABASE_ANON_KEY found in .env"
else
    echo -e "${RED}✗${NC} VITE_SUPABASE_ANON_KEY missing in .env"
fi

if [ -f "backend/.env" ]; then
    if grep -q "SUPABASE_URL" backend/.env; then
        echo -e "${GREEN}✓${NC} SUPABASE_URL found in backend/.env"
    else
        echo -e "${RED}✗${NC} SUPABASE_URL missing in backend/.env"
    fi

    if grep -q "SUPABASE_ANON_KEY" backend/.env; then
        echo -e "${GREEN}✓${NC} SUPABASE_ANON_KEY found in backend/.env"
    else
        echo -e "${RED}✗${NC} SUPABASE_ANON_KEY missing in backend/.env"
    fi
fi
echo ""

echo "8. Documentation Files..."
echo "-------------------------"
check_file "README.md"
check_file "QUICKSTART.md"
check_file "PROJECT_OVERVIEW.md"
check_file "GIT_COMMIT_GUIDE.md"
check_file "COMPLETED_CHECKLIST.md"
echo ""

echo "===================================================="
echo "Verification Complete!"
echo ""
echo "Next Steps:"
echo "1. If any dependencies are missing, install them"
echo "2. Start backend: cd backend && source venv/bin/activate && uvicorn app.main:app --reload"
echo "3. Start frontend: npm run dev"
echo "4. Open http://localhost:5173"
echo ""
echo "For detailed instructions, see QUICKSTART.md"
echo "===================================================="
