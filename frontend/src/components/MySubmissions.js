import React, { useState, useEffect } from 'react';
import { getUserSubmissions } from '../services/api';

const MySubmissions = ({ userId }) => {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        setLoading(true);
        const response = await getUserSubmissions(userId);
        if (response.success) {
          setSubmissions(response.submissions);
        } else {
          setError(response.message || 'Failed to fetch submissions');
        }
      } catch (err) {
        setError('Network error. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchSubmissions();
  }, [userId]);

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Helper function to format e-waste types array for display
  const formatEWasteTypes = (eWasteTypes) => {
    if (Array.isArray(eWasteTypes)) {
      return eWasteTypes.join(', ');
    }
    // Fallback for legacy single string values
    return eWasteTypes || 'Unknown';
  };

  const calculateTotalWeight = () => {
    return submissions.reduce((total, submission) => total + submission.weightKg, 0);
  };

  if (loading) {
    return (
      <div className="my-submissions">
        <h2>My Submissions</h2>
        <div className="loading">Loading your submissions...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="my-submissions">
        <h2>My Submissions</h2>
        <div className="error-message">{error}</div>
      </div>
    );
  }

  return (
    <div className="my-submissions">
      <h2>My Submissions</h2>
      
      {submissions.length === 0 ? (
        <div className="no-submissions">
          <p>You haven't submitted any e-waste yet.</p>
          <p>Start making a difference by submitting your first e-waste item!</p>
        </div>
      ) : (
        <>
          <div className="submissions-summary">
            <div className="summary-card">
              <h3>Total Submissions</h3>
              <span className="summary-number">{submissions.length}</span>
            </div>
            <div className="summary-card">
              <h3>Total Weight</h3>
              <span className="summary-number">{calculateTotalWeight().toFixed(2)} kg</span>
            </div>
          </div>

          <div className="submissions-table-container">
            <table className="submissions-table">
              <thead>
                <tr>
                  <th>E-Waste Type</th>
                  <th>Weight (kg)</th>
                  <th>Location</th>
                  <th>Date Submitted</th>
                </tr>
              </thead>
              <tbody>
                {submissions.map(submission => (
                  <tr key={submission.id}>
                    <td>{formatEWasteTypes(submission.eWasteType)}</td>
                    <td>{submission.weightKg}</td>
                    <td>{submission.location}</td>
                    <td>{formatDate(submission.timestamp)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default MySubmissions;


