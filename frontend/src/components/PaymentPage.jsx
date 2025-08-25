import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom'; // Import useNavigate
import axios from 'axios';

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate(); // Initialize navigate hook
  const { totalAmount, items } = location.state || {}; // Fetch the totalAmount and items from location state

  const [qrCodeData, setQrCodeData] = useState(null);
  const [upiId, setUpiId] = useState('');
  const [error, setError] = useState(null);
  const [isQrVisible, setIsQrVisible] = useState(false); // Track QR visibility

  const handlePaymentRequest = async () => {
    setError(null); // Reset error on each request

    if (!totalAmount) {
      setError('Total Amount is required.');
      return;
    }

    try {
      const response = await axios.post('http://localhost:4000/payment', {
        username: 'user', // Use the actual username here
        totalAmount,
      });

      if (response.data.success) {
        setQrCodeData(response.data.qrCodeData);
        setUpiId(response.data.upiId);
        setIsQrVisible(true); // Show QR after successful generation
      } else {
        setError('Error generating QR code.');
      }
    } catch (error) {
      console.error('Error generating QR code:', error);
      setError('Failed to generate QR code.');
    }
  };

  const handleGoBack = () => {
    navigate(-1); // Navigate back to the previous page
  };

  const handleCloseQr = () => {
    setQrCodeData(null); // Reset QR code data
    setIsQrVisible(false); // Hide QR code
  };

  return (
    <div className="flex flex-col items-center mt-10 bg-gray-50 min-h-screen p-4 relative">
      {/* Go Back Button positioned at top-left */}
      <button
        onClick={handleGoBack}
        className="absolute top-6 left-6 py-2 px-4 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition duration-300 ease-in-out"
      >
        Go Back
      </button>

      <h1 className="text-4xl font-extrabold text-gray-800 mb-8 text-center">Generate Payment QR Code</h1>

      {/* Flex Container for Left and Right Sections */}
      <div className="flex flex-col md:flex-row w-full max-w-5xl bg-white p-6 rounded-lg shadow-lg">

        {/* Left Side - Bill Details */}
        <div className="flex-1 mr-6 mb-6 md:mb-0">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">Bill Details</h2>

          {/* Displaying the items */}
          <div className="space-y-4 mb-6">
            {items && items.map((item, index) => (
              <div key={index} className="flex justify-between text-lg font-medium text-gray-600">
                <span>{item.name}</span>
                <span>₹{item.price.toFixed(2)}</span>
              </div>
            ))}
          </div>

          {/* Displaying total amount */}
          <div className="flex justify-between text-lg font-semibold text-gray-800 border-t pt-4 mt-4 border-gray-300">
            <span>Total Amount</span>
            <span>₹{totalAmount?.toFixed(2)}</span>
          </div>
        </div>

        {/* Right Side - QR Code Section */}
        <div className="flex-1 flex flex-col items-center justify-center mt-8 md:mt-0">
          {/* Generate/Close QR Code Button with improved UI */}
          <button
            onClick={isQrVisible ? handleCloseQr : handlePaymentRequest} // Toggle action based on QR visibility
            className={`py-4 px-10 ${isQrVisible ? 'bg-red-500' : 'bg-green-500'} text-white rounded-full hover:bg-${isQrVisible ? 'red-600' : 'green-600'} transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg mb-6 text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-${isQrVisible ? 'red-400' : 'green-400'} focus:ring-opacity-50 w-full md:w-auto`}
          >
            {isQrVisible ? 'Close QR' : 'Generate QR Code'} {/* Button text changes */}
          </button>

          {/* Error message */}
          {error && <p className="text-red-500 text-lg mb-4">{error}</p>}

          {/* QR Code and Payment Details with smooth animation */}
          {qrCodeData && isQrVisible && (
            <div
              className="text-center transition-all transform duration-700 ease-in-out opacity-0"
              style={{
                opacity: isQrVisible ? 1 : 0,
                transform: isQrVisible ? 'scale(1)' : 'scale(0.8)',
              }}
            >
              <h3 className="text-xl font-medium text-gray-700 mb-3">Payment Details</h3>
              <p className="text-lg text-gray-600 mb-4">UPI ID: <span className="font-semibold text-blue-500">{upiId}</span></p>
              <img
                src={qrCodeData}
                alt="QR Code"
                className="w-full sm:w-56 h-auto mx-auto border-4 border-gray-200 p-2 rounded-lg shadow-md"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
