import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const CheckoutPage = ({ cartItems, clearCart }) => {
  const location = useLocation();
  const navigate = useNavigate();

  // Extract totals passed from CartPage via router state
  const { itemsPrice = 0, taxPrice = 0, deliveryPrice = 0, totalPrice = 0 } = location.state || {};

  // Local state for shipping address form
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [phoneNo, setPhoneNo] = useState('');
  const [pinCode, setPinCode] = useState('');

  // Handle order submission to backend API
  const handleSubmitOrder = async (e) => {
    e.preventDefault();

    if (!cartItems || cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    // Construct the payload to send to the backend
    const orderData = {
      orderItems: cartItems,
      shippingInfo: { address, city, phoneNo, pinCode },
      itemsPrice,
      taxPrice,
      deliveryPrice,
      totalPrice,
      paymentInfo: { id: "PAY_DEMO_" + Date.now(), status: "Paid" } // Demo payment details
    };

    try {
      // Get JWT authentication token from local storage
      const token = localStorage.getItem('token');

      const response = await fetch('http://localhost:4000/api/v1/order/new', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(orderData)
      });

      const data = await response.json();

      if (data.success) {
        alert('🎉 Order Placed Successfully!');
        if (clearCart) clearCart(); // Clear cart items after successful order
        navigate('/orders'); // Redirect user to Order History page
      } else {
        alert('Failed to place order: ' + (data.message || 'Unknown error'));
      }
    } catch (error) {
      console.error("Order API Error:", error);
      alert('Server connection failed. Please try again.');
    }
  };

  return (
    <div style={{ padding: '30px', maxWidth: '500px', margin: 'auto', border: '1px solid #ddd', borderRadius: '8px', marginTop: '20px' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Delivery Details</h2>

      <form onSubmit={handleSubmitOrder}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', fontWeight: 'bold' }}>Address:</label>
          <input 
            type="text" 
            required 
            placeholder="Door No, Street Name"
            value={address} 
            onChange={(e) => setAddress(e.target.value)} 
            style={{ width: '100%', padding: '8px', marginTop: '5px' }} 
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', fontWeight: 'bold' }}>City:</label>
          <input 
            type="text" 
            required 
            placeholder="Hyderabad / Visakhapatnam"
            value={city} 
            onChange={(e) => setCity(e.target.value)} 
            style={{ width: '100%', padding: '8px', marginTop: '5px' }} 
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', fontWeight: 'bold' }}>Phone Number:</label>
          <input 
            type="text" 
            required 
            placeholder="10 digit mobile number"
            value={phoneNo} 
            onChange={(e) => setPhoneNo(e.target.value)} 
            style={{ width: '100%', padding: '8px', marginTop: '5px' }} 
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', fontWeight: 'bold' }}>Pincode:</label>
          <input 
            type="text" 
            required 
            placeholder="500001"
            value={pinCode} 
            onChange={(e) => setPinCode(e.target.value)} 
            style={{ width: '100%', padding: '8px', marginTop: '5px' }} 
          />
        </div>

        {/* Bill Breakdown Summary */}
        <div style={{ backgroundColor: '#f9f9f9', padding: '15px', borderRadius: '5px', marginTop: '20px' }}>
          <p>Item Price: ₹{itemsPrice.toFixed(2)}</p>
          <p>GST & Taxes: ₹{taxPrice.toFixed(2)}</p>
          <p>Delivery Fee: ₹{deliveryPrice}</p>
          <hr />
          <h3>Total Amount: ₹{totalPrice.toFixed(2)}</h3>
        </div>

        <button 
          type="submit" 
          style={{ 
            width: '100%', 
            padding: '12px', 
            backgroundColor: '#28a745', 
            color: 'white', 
            border: 'none', 
            borderRadius: '5px', 
            marginTop: '20px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          Confirm Order
        </button>
      </form>
    </div>
  );
};

export default CheckoutPage;