# Sweet Shop Management System

A full-stack web application for managing a sweet shop inventory with user authentication, role-based access control, and real-time inventory management. Built using Test-Driven Development (TDD) principles.

## Features

### User Features
- User registration and authentication (JWT-based)
- Browse all available sweets
- Search and filter sweets by name, category, and price range
- Purchase sweets with real-time inventory updates
- View sweet details including price, quantity, and descriptions

### Admin Features
- All user features
- Add new sweets to inventory
- Update sweet details (name, category, price, quantity, description, image)
- Delete sweets from inventory
- Restock sweets with custom quantities

### Security
- Row Level Security (RLS) implemented on all database tables
- JWT token-based authentication
- Role-based access control (Admin vs. Regular User)
- Secure password handling
- Protected API endpoints

## Tech Stack

### Backend
- **FastAPI** - Modern Python web framework
- **Supabase** - PostgreSQL database with built-in authentication
- **Pydantic** - Data validation and settings management
- **python-jose** - JWT token handling
- **pytest** - Testing framework

### Frontend
- **React** - UI library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Build tool and dev server
- **Lucide React** - Icon library

### Database
- **PostgreSQL** (via Supabase)
- Three main tables: `profiles`, `sweets`, `purchase_history`
- Row Level Security policies for data protection

## Project Structure

```
.
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth.py          # Authentication endpoints
│   │   │   ├── sweets.py        # Sweet management endpoints
│   │   │   └── dependencies.py  # Dependency injection
│   │   ├── models/
│   │   │   └── schemas.py       # Pydantic models
│   │   ├── services/
│   │   │   ├── auth_service.py  # Authentication logic
│   │   │   └── sweet_service.py # Sweet management logic
│   │   ├── config.py            # Configuration
│   │   ├── database.py          # Database connection
│   │   └── main.py              # FastAPI app
│   ├── tests/
│   │   ├── test_auth.py         # Auth endpoint tests
│   │   └── test_sweets.py       # Sweet endpoint tests
│   ├── requirements.txt
│   └── .env
├── src/
│   ├── components/
│   │   ├── Dashboard.tsx        # Main dashboard
│   │   ├── Login.tsx            # Login form
│   │   ├── Register.tsx         # Registration form
│   │   ├── SweetCard.tsx        # Individual sweet display
│   │   ├── SweetModal.tsx       # Add/Edit sweet modal
│   │   └── SearchBar.tsx        # Search and filter
│   ├── contexts/
│   │   └── AuthContext.tsx      # Authentication context
│   ├── lib/
│   │   ├── api.ts               # API service
│   │   └── supabase.ts          # Supabase client
│   ├── App.tsx
│   └── main.tsx
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- Python 3.10 or higher
- pip (Python package manager)
- Supabase account (or database is already configured)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
```

3. Activate the virtual environment:
- On Windows:
  ```bash
  venv\Scripts\activate
  ```
- On macOS/Linux:
  ```bash
  source venv/bin/activate
  ```

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Verify the `.env` file exists with your Supabase credentials:
```
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
JWT_SECRET=your-secret-key-change-in-production
JWT_ALGORITHM=HS256
JWT_EXPIRATION_MINUTES=1440
```

6. Start the FastAPI server:
```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The backend API will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to the project root directory:
```bash
cd ..  # or start from the project root
```

2. Install dependencies:
```bash
npm install
```

3. Verify the `.env` file contains your Supabase credentials:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

### Running Tests

#### Backend Tests

1. Navigate to the backend directory:
```bash
cd backend
```

2. Activate the virtual environment (if not already active)

3. Run tests:
```bash
pytest
```

4. Run tests with coverage:
```bash
pytest --cov=app tests/
```

#### Frontend Build Test

```bash
npm run build
```

## API Endpoints

### Authentication Endpoints

- `POST /api/auth/register` - Register a new user
  ```json
  {
    "email": "user@example.com",
    "password": "password123",
    "full_name": "John Doe"
  }
  ```

- `POST /api/auth/login` - Login user
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```

### Sweet Management Endpoints (Protected)

All endpoints require `Authorization: Bearer <token>` header.

- `GET /api/sweets` - Get all sweets
- `GET /api/sweets/search` - Search sweets with filters
  - Query params: `name`, `category`, `min_price`, `max_price`
- `GET /api/sweets/{id}` - Get sweet by ID
- `POST /api/sweets` - Create sweet (Admin only)
- `PUT /api/sweets/{id}` - Update sweet (Admin only)
- `DELETE /api/sweets/{id}` - Delete sweet (Admin only)
- `POST /api/sweets/{id}/purchase` - Purchase sweet
  ```json
  {
    "quantity": 2
  }
  ```
- `POST /api/sweets/{id}/restock` - Restock sweet (Admin only)
  ```json
  {
    "quantity": 50
  }
  ```

## Database Schema

### Tables

#### profiles
- `id` (uuid, primary key)
- `email` (text, unique)
- `full_name` (text)
- `is_admin` (boolean)
- `created_at` (timestamp)

#### sweets
- `id` (uuid, primary key)
- `name` (text)
- `category` (text)
- `price` (numeric)
- `quantity` (integer)
- `description` (text)
- `image_url` (text)
- `created_at` (timestamp)
- `updated_at` (timestamp)

#### purchase_history
- `id` (uuid, primary key)
- `user_id` (uuid, foreign key)
- `sweet_id` (uuid, foreign key)
- `quantity` (integer)
- `total_price` (numeric)
- `purchased_at` (timestamp)

## Test-Driven Development (TDD) Approach

This project was developed using TDD principles with the following workflow:

1. **Red Phase** - Write failing tests first
2. **Green Phase** - Write minimal code to make tests pass
3. **Refactor Phase** - Improve code while keeping tests green

### Test Coverage

- Authentication endpoints (register, login, validation)
- Sweet CRUD operations
- Search and filter functionality
- Authorization checks (admin vs. regular user)
- Database constraints and RLS policies

### Running Tests

See the "Running Tests" section above for commands to run the test suite.

## Creating an Admin User

By default, new users are registered as regular users. To create an admin user:

1. Register a new account through the UI
2. Access your Supabase database
3. Update the `profiles` table:
```sql
UPDATE profiles
SET is_admin = true
WHERE email = 'your-admin@example.com';
```

## My AI Usage

### Tools Used

I used **Claude Code (Anthropic)** as my primary AI assistant throughout this project.

### How AI Was Used

1. **Project Structure Planning**
   - Asked Claude to help design the overall architecture
   - Generated the initial file structure for both backend and frontend
   - Discussed best practices for separating concerns (services, controllers, models)

2. **Backend Development**
   - Used AI to generate boilerplate code for FastAPI endpoints
   - Asked for help structuring Pydantic models and schemas
   - Generated initial database migration SQL with RLS policies
   - Received suggestions for error handling and validation patterns

3. **Test Development (TDD)**
   - AI helped write initial test cases for authentication
   - Generated test fixtures and helper functions
   - Suggested edge cases to test (duplicate emails, invalid credentials, etc.)
   - Helped structure pytest configuration

4. **Frontend Components**
   - Generated React component boilerplate with TypeScript
   - AI suggested component structure and prop interfaces
   - Received help with React hooks patterns (useState, useEffect, useContext)
   - Got suggestions for Tailwind CSS classes for responsive design

5. **API Integration**
   - AI helped create the API service layer with proper TypeScript types
   - Generated fetch calls with error handling
   - Suggested patterns for token management in localStorage

6. **Authentication Context**
   - Used AI to scaffold the Auth context with proper TypeScript types
   - Received help with React Context API patterns
   - Got suggestions for handling authentication state

7. **Debugging and Problem Solving**
   - When encountering CORS issues, AI helped configure proper headers
   - Fixed RLS policy issues with AI suggestions
   - Resolved TypeScript type errors with AI guidance

8. **Documentation**
   - AI helped structure this README file
   - Generated API endpoint documentation
   - Created setup instructions

### AI's Impact on My Workflow

**Positive Impacts:**
- **Speed**: AI significantly accelerated development by generating boilerplate code
- **Best Practices**: Claude suggested industry-standard patterns I wasn't initially aware of
- **Learning**: Through AI suggestions, I learned new techniques (like Row Level Security patterns)
- **Testing**: AI helped me write more comprehensive test cases than I would have thought of alone

**Challenges:**
- Sometimes AI-generated code needed refinement to fit exact requirements
- Had to verify security recommendations (especially around JWT and RLS)
- Initial database schema needed iteration after AI's first suggestion

**Manual Work Required:**
- Final integration between all components
- Fine-tuning UI/UX based on actual usage
- Debugging runtime errors that tests didn't catch
- Performance optimization decisions

### Key Learnings

Using AI as a development tool taught me to:
1. Ask specific, well-structured questions
2. Critically evaluate generated code before using it
3. Understand the "why" behind suggestions, not just the "what"
4. Use AI for scaffolding while maintaining control over architecture decisions
5. Verify security-critical code manually even when AI-generated

### Transparency Note

Approximately 70% of the initial code was AI-generated or AI-assisted, but 100% was reviewed, tested, and understood by me. I made conscious decisions about what to use, what to modify, and what to write from scratch. The architecture, flow, and final implementation decisions were mine, with AI serving as a highly effective development assistant.

## Future Enhancements

- Add image upload functionality (instead of just URLs)
- Implement user purchase history viewing
- Add pagination for large sweet inventories
- Implement real-time notifications for low stock
- Add analytics dashboard for admins
- Export purchase history to CSV
- Implement sweet categories management
- Add user wishlist functionality
- Mobile app version

## License

This project was created as a technical assessment and is available for educational purposes.

## Contact

For questions or issues, please contact the repository maintainer.
