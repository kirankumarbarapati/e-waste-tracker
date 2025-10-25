import React, { useState, useEffect } from 'react';
import { getLeaderboard } from '../services/api';

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        setLoading(true);
        const response = await getLeaderboard();
        if (response.success) {
          setLeaderboard(response.leaderboard);
        } else {
          setError(response.message || 'Failed to fetch leaderboard');
        }
      } catch (err) {
        setError('Network error. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, []);

  const getRankIcon = (index) => {
    switch (index) {
      case 0:
        return '🥇';
      case 1:
        return '🥈';
      case 2:
        return '🥉';
      default:
        return `#${index + 1}`;
    }
  };

  if (loading) {
    return (
      <div className="leaderboard">
        <h2>Leaderboard</h2>
        <div className="loading">Loading leaderboard...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="leaderboard">
        <h2>Leaderboard</h2>
        <div className="error-message">{error}</div>
      </div>
    );
  }

  return (
    <div className="leaderboard">
      <h2>Environmental Impact Leaderboard</h2>
      <p>See who's making the biggest difference in e-waste management!</p>
      
      {leaderboard.length === 0 ? (
        <div className="no-data">
          <p>No submissions yet. Be the first to make an impact!</p>
        </div>
      ) : (
        <div className="leaderboard-container">
          <div className="leaderboard-header">
            <div className="rank-header">Rank</div>
            <div className="user-header">User</div>
            <div className="weight-header">Total Weight (kg)</div>
          </div>
          
          {leaderboard.map((entry, index) => (
            <div key={entry.userId} className={`leaderboard-entry ${index < 3 ? 'top-three' : ''}`}>
              <div className="rank">
                <span className="rank-icon">{getRankIcon(index)}</span>
              </div>
              <div className="user">
                <span className="username">{entry.username}</span>
              </div>
              <div className="weight">
                <span className="weight-value">{entry.totalWeightKg}</span>
                <span className="weight-unit">kg</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="leaderboard-footer">
        <p>
          <strong>Total Environmental Impact:</strong> {leaderboard.reduce((total, entry) => total + entry.totalWeightKg, 0).toFixed(2)} kg of e-waste properly disposed
        </p>
      </div>
    </div>
  );
};

export default Leaderboard;







