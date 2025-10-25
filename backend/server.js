import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { 
  initializeDatabase, 
  createUser, 
  findUserByUsername, 
  findUserById,
  verifyPassword,
  createSubmission,
  getUserSubmissions,
  getLeaderboard
} from './database.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Root endpoint
app.get('/', (req, res) => {
  res.json({ message: 'e-Track Backend Running!' });
});

// User registration endpoint
app.post('/api/users/register', async (req, res) => {
  try {
    const { username, password } = req.body;

    // Validate input
    if (!username || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'Username and password are required' 
      });
    }

    // Create new user with hashed password
    const newUser = await createUser(username, password);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      user: { id: newUser.id, username: newUser.username }
    });
  } catch (error) {
    if (error.message === 'Username already exists') {
      return res.status(400).json({ 
        success: false, 
        message: 'Username already exists' 
      });
    }
    console.error('Registration error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error' 
    });
  }
});

// User login endpoint
app.post('/api/users/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    // Validate input
    if (!username || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'Username and password are required' 
      });
    }

    // Find user by username
    const user = await findUserByUsername(username);
    if (!user) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid credentials' 
      });
    }

    // Verify password
    const isValidPassword = await verifyPassword(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid credentials' 
      });
    }

    res.json({
      success: true,
      message: 'Login successful',
      token: 'DUMMY_TOKEN_123',
      user: { id: user.id, username: user.username }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error' 
    });
  }
});

// Submit e-waste endpoint
app.post('/api/ewaste/submit', async (req, res) => {
  try {
    const { userId, eWasteType, weightKg, location, source, binId } = req.body;

    // Validate input
    if (!userId || !eWasteType || !weightKg || !location) {
      return res.status(400).json({ 
        success: false, 
        message: 'All fields are required' 
      });
    }

    // Validate eWasteType is an array and not empty
    if (!Array.isArray(eWasteType) || eWasteType.length === 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'At least one e-waste type must be selected' 
      });
    }

    // Validate weight is a positive number
    if (isNaN(weightKg) || weightKg <= 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Weight must be a positive number' 
      });
    }

    // Check if user exists
    const user = await findUserById(parseInt(userId));
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User not found' 
      });
    }

    // Create new submission
    const newSubmission = await createSubmission(
      parseInt(userId),
      eWasteType,
      parseFloat(weightKg),
      location,
      source || "manual",
      binId || null
    );

    res.status(201).json({
      success: true,
      message: 'E-waste submission recorded successfully',
      submission: newSubmission
    });
  } catch (error) {
    console.error('Submission error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error' 
    });
  }
});

// Get user's e-waste submissions
app.get('/api/ewaste/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const userSubmissions = await getUserSubmissions(parseInt(userId));

    res.json({
      success: true,
      submissions: userSubmissions
    });
  } catch (error) {
    console.error('Get submissions error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error' 
    });
  }
});

// Get leaderboard
app.get('/api/leaderboard', async (req, res) => {
  try {
    const leaderboard = await getLeaderboard();

    res.json({
      success: true,
      leaderboard
    });
  } catch (error) {
    console.error('Leaderboard error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error' 
    });
  }
});

// Initialize database and start server
const startServer = async () => {
  try {
    await initializeDatabase();
    app.listen(PORT, () => {
      console.log(`e-Track Backend running on port ${PORT}`);
      console.log(`Visit http://localhost:${PORT} to test the API`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();


