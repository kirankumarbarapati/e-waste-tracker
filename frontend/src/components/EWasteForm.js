import React, { useState } from 'react';
import { submitEWaste } from '../services/api';

const EWasteForm = ({ userId }) => {
  // Manual form state
  const [formData, setFormData] = useState({
    eWasteType: [], // Changed to array to support multiple selections
    weightKg: '',
    location: ''
  });
  
  // Smart-Bin Mode state
  const [isBinModeActive, setIsBinModeActive] = useState(false);
  const [binIdInput, setBinIdInput] = useState('');
  const [connectedBinId, setConnectedBinId] = useState('');
  const [simulatedWeight, setSimulatedWeight] = useState(null);
  
  // Common state
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const eWasteTypes = [
    'Smartphones',
    'Laptops',
    'Tablets',
    'Desktop Computers',
    'Monitors',
    'Keyboards',
    'Mice',
    'Printers',
    'Cameras',
    'Headphones',
    'Batteries',
    'Chargers',
    'Other'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'eWasteType') {
      // Handle multi-select for e-waste types
      const selectedOptions = Array.from(e.target.selectedOptions, option => option.value);
      setFormData({
        ...formData,
        [name]: selectedOptions
      });
    } else if (name === 'binIdInput') {
      // Handle bin ID input for Smart-Bin Mode
      setBinIdInput(value);
    } else {
      // Handle single value inputs
      setFormData({
        ...formData,
        [name]: value
      });
    }
    setMessage('');
  };

  // Toggle Smart-Bin Mode
  const toggleBinMode = () => {
    setIsBinModeActive(!isBinModeActive);
    setMessage('');
    // Reset bin-related state when toggling off
    if (isBinModeActive) {
      setBinIdInput('');
      setConnectedBinId('');
      setSimulatedWeight(null);
    }
  };

  // Connect to Bin functionality
  const handleConnectToBin = () => {
    if (!binIdInput.trim()) {
      setMessage('Please enter a Bin ID');
      return;
    }
    
    setConnectedBinId(binIdInput.trim());
    setMessage(`Successfully connected to bin: ${binIdInput.trim()}`);
    setBinIdInput('');
  };

  // Simulate Smart-Bin Drop-off
  const handleSimulateDropOff = async () => {
    if (!connectedBinId) {
      setMessage('Please connect to a bin first');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      // Generate random weight between 0.1 and 5.0 kg
      const randomWeight = Math.round((Math.random() * 4.9 + 0.1) * 10) / 10;
      setSimulatedWeight(randomWeight);

      // Fixed values for Smart-Bin Mode
      const binSubmission = {
        eWasteType: ["Mixed E-Waste"],
        weightKg: randomWeight,
        location: `Bin-${connectedBinId} Location`,
        source: "smart-bin",
        binId: connectedBinId
      };

      const response = await submitEWaste(
        userId,
        binSubmission.eWasteType,
        binSubmission.weightKg,
        binSubmission.location,
        binSubmission.source,
        binSubmission.binId
      );

      if (response.success) {
        setMessage(`E-waste drop-off of ${randomWeight} kg recorded from Bin ${connectedBinId}!`);
        // Reset bin connection state
        setConnectedBinId('');
        setSimulatedWeight(null);
      } else {
        setMessage(`Error: ${response.message}`);
      }
    } catch (err) {
      setMessage('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Manual form submission (existing functionality)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    // Comprehensive validation for manual submission
    if (formData.eWasteType.length === 0) {
      setMessage('Please select at least one e-waste type.');
      setLoading(false);
      return;
    }

    // Validate weight
    const weight = parseFloat(formData.weightKg);
    if (isNaN(weight) || weight <= 0) {
      setMessage('Please enter a valid weight greater than 0.');
      setLoading(false);
      return;
    }

    // Validate location
    if (!formData.location.trim()) {
      setMessage('Please enter a location.');
      setLoading(false);
      return;
    }

    try {
      const response = await submitEWaste(
        userId,
        formData.eWasteType, // Array of selected types
        weight, // Validated numeric weight
        formData.location.trim(), // Trimmed location
        "manual" // Source: manual submission
      );

      if (response.success) {
        setMessage('E-waste submission recorded successfully!');
        // Clear form after successful submission
        setFormData({
          eWasteType: [], // Reset to empty array
          weightKg: '',
          location: ''
        });
      } else {
        setMessage(`Error: ${response.message}`);
      }
    } catch (err) {
      setMessage('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ewaste-form">
      <h2>Submit E-Waste</h2>
      <p>Record your electronic waste contribution to help track environmental impact.</p>
      
      {/* Smart-Bin Mode Toggle */}
      <div className="bin-mode-toggle">
        <div className="toggle-container">
          <label className="toggle-label">
            <input
              type="checkbox"
              checked={isBinModeActive}
              onChange={toggleBinMode}
              className="toggle-input"
            />
            <span className="toggle-slider"></span>
            <span className="toggle-text">Smart-Bin Mode</span>
          </label>
        </div>
        <p className="toggle-description">
          {isBinModeActive 
            ? "Simulate interaction with a physical smart bin for automated drop-off"
            : "Manually enter e-waste details for submission"
          }
        </p>
      </div>

      {/* Smart-Bin Mode Interface */}
      {isBinModeActive ? (
        <div className="bin-mode-interface">
          <h3>Smart-Bin Connection</h3>
          
          {!connectedBinId ? (
            <div className="bin-connection">
              <div className="form-group">
                <label htmlFor="binIdInput">Bin ID:</label>
                <input
                  type="text"
                  id="binIdInput"
                  name="binIdInput"
                  value={binIdInput}
                  onChange={handleChange}
                  placeholder="Enter Bin ID (e.g., BIN001)"
                  disabled={loading}
                />
              </div>
              <button
                type="button"
                onClick={handleConnectToBin}
                className="connect-btn"
                disabled={loading || !binIdInput.trim()}
              >
                Connect to Bin
              </button>
            </div>
          ) : (
            <div className="bin-connected">
              <div className="connection-status">
                <span className="status-indicator">🟢</span>
                <span>Connected to Bin: <strong>{connectedBinId}</strong></span>
              </div>
              <button
                type="button"
                onClick={handleSimulateDropOff}
                className="simulate-btn"
                disabled={loading}
              >
                {loading ? 'Processing...' : 'Simulate Smart-Bin Drop-off'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setConnectedBinId('');
                  setMessage('');
                }}
                className="disconnect-btn"
                disabled={loading}
              >
                Disconnect
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Manual Form Interface */
        <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label htmlFor="eWasteType">E-Waste Types (Select multiple):</label>
          <select
            id="eWasteType"
            name="eWasteType"
            value={formData.eWasteType}
            onChange={handleChange}
            required
            disabled={loading}
            multiple
            size="6"
            style={{ minHeight: '120px' }}
          >
            {eWasteTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
          <small style={{ color: '#666', fontSize: '0.9rem' }}>
            Hold Ctrl (or Cmd on Mac) to select multiple types
          </small>
        </div>

        <div className="form-group">
          <label htmlFor="weightKg">Weight (kg):</label>
          <input
            type="number"
            id="weightKg"
            name="weightKg"
            value={formData.weightKg}
            onChange={handleChange}
            step="0.1"
            min="0.1"
            required
            disabled={loading}
            placeholder="e.g., 0.5"
          />
        </div>

        <div className="form-group">
          <label htmlFor="location">Location:</label>
          <input
            type="text"
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
            disabled={loading}
            placeholder="e.g., New York, NY"
          />
        </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit E-Waste Manually'}
          </button>
        </form>
      )}

      {/* Message Display */}
      {message && (
        <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>
          {message}
        </div>
      )}
    </div>
  );
};

export default EWasteForm;


