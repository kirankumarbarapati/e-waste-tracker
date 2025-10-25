// API service layer for communicating with the e-Track backend

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Helper function to handle API responses
const handleResponse = async (response) => {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'API request failed');
  }
  return data;
};

// User authentication API calls
export const register = async (username, password) => {
  try {
    const response = await fetch(`${API_BASE_URL}/users/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password }),
    });
    return await handleResponse(response);
  } catch (error) {
    return { success: false, message: error.message };
  }
};

export const login = async (username, password) => {
  try {
    const response = await fetch(`${API_BASE_URL}/users/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password }),
    });
    return await handleResponse(response);
  } catch (error) {
    return { success: false, message: error.message };
  }
};

// E-waste submission API calls
// Parameters:
// - userId: string - User ID for the submission
// - eWasteType: array - Array of selected e-waste types (e.g., ["Smartphones", "Laptops"])
// - weightKg: number - Weight in kilograms (must be > 0)
// - location: string - Location where e-waste was disposed
// - source: string - "manual" for manual submissions, "smart-bin" for bin submissions
// - binId: string|null - Bin ID for smart-bin submissions (optional)
export const submitEWaste = async (userId, eWasteType, weightKg, location, source = "manual", binId = null) => {
  try {
    const requestBody = {
      userId,
      eWasteType, // Array of selected e-waste types
      weightKg, // Numeric weight value
      location, // String location
      source // "manual" or "smart-bin"
    };

    // Add binId only if provided (for Smart-Bin Mode)
    if (binId) {
      requestBody.binId = binId;
    }

    const response = await fetch(`${API_BASE_URL}/ewaste/submit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });
    return await handleResponse(response);
  } catch (error) {
    return { success: false, message: error.message };
  }
};

export const getUserSubmissions = async (userId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/ewaste/user/${userId}`);
    return await handleResponse(response);
  } catch (error) {
    return { success: false, message: error.message };
  }
};

export const getLeaderboard = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/leaderboard`);
    return await handleResponse(response);
  } catch (error) {
    return { success: false, message: error.message };
  }
};

// Health check API call
export const checkBackendHealth = async () => {
  try {
    const baseUrl = process.env.REACT_APP_API_URL?.replace('/api', '') || 'http://localhost:5000';
    const response = await fetch(`${baseUrl}/`);
    return await handleResponse(response);
  } catch (error) {
    return { success: false, message: 'Backend is not running' };
  }
};


