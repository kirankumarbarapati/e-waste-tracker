# e-Track - E-Waste Management System

**Innovating for e-Waste Solutions**

e-Track is a comprehensive e-waste management platform that allows users to track their electronic waste contributions, view their environmental impact, and compete with others on a leaderboard. This application demonstrates modern web development practices with a React frontend and Express.js backend.

## 🌟 Key Features

- **User Authentication**: Secure registration and login system with password hashing
- **E-Waste Submission**: Record electronic waste with type, weight, and location
- **Personal Dashboard**: View your submission history and environmental impact
- **Leaderboard**: Compete with other users and see who's making the biggest environmental impact
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Data**: Live updates of submissions and leaderboard rankings
- **Persistent Database**: SQLite database for data persistence across sessions
- **Smart-Bin Mode**: Simulate interaction with physical smart bins for automated drop-off

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)
- Git

### Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/e-track-project.git
   cd e-track-project
   ```
   
   Or download the ZIP file and extract it.

2. **Quick Setup (Recommended)**
   ```bash
   # Backend setup
   cd backend
   cp .env.example .env
   npm install
   npm start
   
   # Frontend setup (in a new terminal)
   cd frontend
   npm install
   npm start
   ```

3. **Manual Setup (Alternative)**
   ```bash
   # Create Environment File
   cd backend
   cp .env.example .env
   # Edit .env if needed (default PORT=5000)
   
   # Install Backend Dependencies
   npm install
   
   # Install Frontend Dependencies
   cd ../frontend
   npm install
   
   # Start the Backend Server
   cd ../backend
   npm start
   # The backend will run on http://localhost:5000
   
   # Start the Frontend Application (in a new terminal)
   cd frontend
   npm start
   # The frontend will run on http://localhost:3000
   ```

4. **Open your browser** and navigate to `http://localhost:3000`

## 📋 Default Credentials

- **Demo User**: `demo_user` / `demo123`
- You can also register new users through the application

## 🗄️ Database Integration

The application now uses **SQLite** for persistent data storage instead of in-memory arrays:

- **Users Table**: Stores user accounts with hashed passwords
- **E-Waste Submissions Table**: Stores all e-waste submissions with foreign key relationships
- **Automatic Setup**: Database tables are created automatically on first run
- **Demo Data**: A demo user (`demo_user` / `demo123`) is created for testing

### Database Features
- ✅ Password hashing with bcryptjs
- ✅ Foreign key relationships
- ✅ Automatic timestamps
- ✅ Database indexes for performance
- ✅ JSON storage for e-waste type arrays

## 📁 Project Structure

```
e-track-project/
├── backend/
│   ├── package.json          # Backend dependencies and scripts
│   ├── server.js             # Express.js server with API endpoints
│   ├── database.js           # SQLite database connection and operations
│   ├── data.js               # DEPRECATED: In-memory data storage
│   ├── etrack.db             # SQLite database file (created automatically)
│   ├── .env.example          # Environment variables template
│   └── .env                  # Environment variables (create from .env.example)
├── frontend/
│   ├── public/
│   │   └── index.html        # HTML template
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── Header.js
│   │   │   ├── EWasteForm.js
│   │   │   ├── MySubmissions.js
│   │   │   ├── Leaderboard.js
│   │   │   ├── LoginForm.js
│   │   │   └── RegisterForm.js
│   │   ├── services/
│   │   │   └── api.js        # API service layer
│   │   ├── styles/
│   │   │   └── App.css       # Application styles
│   │   ├── App.js            # Main React component
│   │   └── index.js          # React entry point
│   └── package.json          # Frontend dependencies
└── README.md                 # This file
```

## 🔧 API Endpoints

### Authentication
- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login with username and password

### E-Waste Management
- `POST /api/ewaste/submit` - Submit new e-waste entry
- `GET /api/ewaste/user/:userId` - Get user's submissions
- `GET /api/leaderboard` - Get environmental impact leaderboard

### Health Check
- `GET /` - Backend health check

## 🎯 Usage Guide

### Getting Started
1. **Register**: Create a new account with a username and password
2. **Login**: Sign in to access the full application
3. **Submit E-Waste**: Record your electronic waste contributions
4. **Track Progress**: View your submission history and total impact
5. **Compete**: Check the leaderboard to see how you rank

### E-Waste Types Supported
- Smartphones
- Laptops
- Tablets
- Desktop Computers
- Monitors
- Keyboards & Mice
- Printers
- Cameras
- Headphones
- Batteries
- Chargers
- Other electronic devices

## 🛠️ Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

### Frontend
- **React** - User interface library
- **React Router DOM** - Client-side routing
- **CSS3** - Styling and responsive design

### Development Tools
- **npm** - Package management
- **Create React App** - Frontend build tooling

## 🔒 Security Features

- Input validation on all forms
- Password confirmation for registration
- Protected routes for authenticated users
- Error handling for network requests
- XSS protection through React's built-in sanitization

## 🌱 Environmental Impact

e-Track helps users:
- **Track** their e-waste disposal habits
- **Quantify** their environmental impact
- **Motivate** proper e-waste disposal through gamification
- **Educate** about the importance of electronic waste management

## 🚧 Development Notes

### Data Storage
- Currently uses in-memory storage for demonstration
- In production, would integrate with a proper database (MongoDB, PostgreSQL, etc.)
- User sessions are managed through localStorage

### Authentication
- Uses dummy tokens for demonstration
- In production, would implement JWT tokens or OAuth
- Passwords are stored in plain text (not recommended for production)

### Error Handling
- Basic error handling implemented
- Network errors are caught and displayed to users
- Form validation prevents invalid submissions

## 🚀 Deployment

For production deployment, see the [DEPLOYMENT.md](DEPLOYMENT.md) file for detailed instructions.

### Quick Deployment Summary

**Backend (Render/Fly.io/Cyclic.sh)**:
- Set `PORT` environment variable
- SQLite database persists automatically
- No additional database setup required

**Frontend (Vercel/Netlify)**:
- Set `REACT_APP_API_URL` environment variable to your backend URL
- Example: `https://your-backend.onrender.com/api`

## 📚 Additional Documentation

- **[SETUP.md](SETUP.md)** - Detailed setup instructions
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Production deployment guide

## 🤝 Contributing

This is a hackathon project demonstrating e-waste management concepts. The application now includes:

1. ✅ **Database Integration**: SQLite database with persistent storage
2. ✅ **Authentication**: Secure authentication with password hashing
3. ✅ **Data Validation**: Server-side validation and sanitization
4. **Testing**: Add unit and integration tests
5. **Deployment**: Set up CI/CD pipeline and cloud deployment
6. **Monitoring**: Add logging and error tracking
7. **Security**: Implement proper password hashing and security headers

### How to Contribute

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is created for educational and demonstration purposes. Feel free to use and modify for your own projects.

## 🙏 Acknowledgments

Created for the e-Waste Hackathon to promote environmental awareness and proper electronic waste management practices.

- Built for hackathon demonstration
- Uses modern web technologies
- Designed for easy deployment and scaling

---

**Start making a difference today! Track your e-waste and help create a more sustainable future.** 🌍♻️
