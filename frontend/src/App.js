import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import EWasteForm from './components/EWasteForm';
import MySubmissions from './components/MySubmissions';
import Leaderboard from './components/Leaderboard';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';

function App() {
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  // Load user from localStorage on app start
  useEffect(() => {
    const savedUser = localStorage.getItem('eTrackUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Save user to localStorage when it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('eTrackUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('eTrackUser');
    }
  }, [user]);

  const handleLogin = (userData) => {
    setUser(userData);
    setShowLogin(false);
    setShowRegister(false);
  };

  const handleLogout = () => {
    setUser(null);
    setShowLogin(false);
    setShowRegister(false);
  };

  const Home = () => (
    <div className="home">
      <h1>Welcome to e-Track</h1>
      <p>Innovating for e-Waste Solutions</p>
      <div className="home-content">
        <h2>Track Your E-Waste Impact</h2>
        <p>
          Join our community of environmentally conscious individuals who are making a difference 
          by properly disposing of electronic waste. Track your contributions and see how you 
          stack up against other eco-warriors!
        </p>
        <div className="features">
          <div className="feature">
            <h3>📱 Submit E-Waste</h3>
            <p>Record your electronic waste submissions with details about type, weight, and location.</p>
          </div>
          <div className="feature">
            <h3>📊 Track Progress</h3>
            <p>View your submission history and see your environmental impact over time.</p>
          </div>
          <div className="feature">
            <h3>🏆 Leaderboard</h3>
            <p>Compete with other users and see who's making the biggest environmental impact.</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <Router>
      <div className="App">
        <Header 
          currentUser={user} 
          onLoginClick={() => setShowLogin(true)}
          onRegisterClick={() => setShowRegister(true)}
          onLogout={handleLogout}
        />
        
        <main className="main-content">
          {!user && (showLogin || showRegister) && (
            <div className="auth-overlay">
              <div className="auth-modal">
                {showLogin && (
                  <LoginForm 
                    onLogin={handleLogin}
                    onSwitchToRegister={() => {
                      setShowLogin(false);
                      setShowRegister(true);
                    }}
                    onClose={() => setShowLogin(false)}
                  />
                )}
                {showRegister && (
                  <RegisterForm 
                    onRegister={handleLogin}
                    onSwitchToLogin={() => {
                      setShowRegister(false);
                      setShowLogin(true);
                    }}
                    onClose={() => setShowRegister(false)}
                  />
                )}
              </div>
            </div>
          )}

          <Routes>
            <Route path="/" element={<Home />} />
            <Route 
              path="/submit" 
              element={user ? <EWasteForm userId={user.id} /> : <Navigate to="/" />} 
            />
            <Route 
              path="/mysubmissions" 
              element={user ? <MySubmissions userId={user.id} /> : <Navigate to="/" />} 
            />
            <Route path="/leaderboard" element={<Leaderboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;



