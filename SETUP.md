# e-Track Setup Guide

This guide will help you set up the e-Track project on your local machine.

## Prerequisites

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** (for cloning the repository)

## Quick Setup

### 1. Clone the Repository
```bash
git clone <your-repository-url>
cd e-track-project
```

### 2. Backend Setup
```bash
# Navigate to backend directory
cd backend

# Copy environment file
cp .env.example .env

# Install dependencies
npm install

# Start the backend server
npm start
```

The backend will run on `http://localhost:5000`

### 3. Frontend Setup
```bash
# Open a new terminal and navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the frontend application
npm start
```

The frontend will run on `http://localhost:3000`

### 4. Access the Application
Open your browser and go to `http://localhost:3000`

## Default Credentials

- **Demo User**: `demo_user` / `demo123`
- You can also register new users through the application

## Project Structure

```
e-track-project/
├── backend/                 # Express.js API server
│   ├── database.js         # SQLite database operations
│   ├── server.js           # Main server file
│   ├── package.json        # Backend dependencies
│   └── .env.example        # Environment variables template
├── frontend/               # React application
│   ├── src/               # Source code
│   ├── public/            # Static files
│   └── package.json       # Frontend dependencies
├── .gitignore             # Git ignore rules
├── README.md              # Project documentation
└── SETUP.md               # This file
```

## Features

- ✅ User registration and login
- ✅ E-waste submission tracking
- ✅ Personal submission history
- ✅ Leaderboard with user rankings
- ✅ Smart-Bin mode simulation
- ✅ Responsive design
- ✅ SQLite database persistence

## Troubleshooting

### Backend Issues
- **Port already in use**: Change `PORT` in `backend/.env`
- **Database errors**: Delete `backend/etrack.db` and restart
- **Dependencies issues**: Run `npm install` in backend directory

### Frontend Issues
- **Port already in use**: React will prompt to use a different port
- **API connection errors**: Ensure backend is running on port 5000
- **Dependencies issues**: Run `npm install` in frontend directory

### Common Commands
```bash
# Install dependencies
npm install

# Start development server
npm start

# Check if ports are in use
netstat -ano | findstr :5000  # Backend
netstat -ano | findstr :3000  # Frontend
```

## Development

### Backend Development
- Server auto-restarts on file changes
- Database is automatically created on first run
- Check console for database initialization messages

### Frontend Development
- Hot reload enabled
- Browser automatically refreshes on changes
- Check browser console for any errors

## Production Deployment

See the main README.md for deployment instructions to platforms like:
- **Backend**: Render, Fly.io, Cyclic.sh
- **Frontend**: Vercel, Netlify

## Support

If you encounter any issues:
1. Check the console logs for error messages
2. Ensure all dependencies are installed
3. Verify that both backend and frontend are running
4. Check that ports 3000 and 5000 are available

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

**Happy coding! 🚀**
