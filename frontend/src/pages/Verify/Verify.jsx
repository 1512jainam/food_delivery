import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { StoreContext } from '../../Context/StoreContext';
import './Verify.css'
import { toast } from 'react-toastify';

const Verify = () => {
  const { url } = useContext(StoreContext)
  const [searchParams, setSearchParams] = useSearchParams();
  const [verifying, setVerifying] = useState(true);
  const [error, setError] = useState(null);
  
  const success = searchParams.get("success")
  const orderId = searchParams.get("orderId")

  const navigate = useNavigate();

  const verifyPayment = async () => {
    try {
      const response = await axios.post(url + "/api/order/verify", { success, orderId });
      if (response.data.success) {
        toast.success("Payment verified successfully!");
        setTimeout(() => {
          navigate("/myorders");
        }, 1500);
      }
      else {
        setError("Payment verification failed");
        toast.error("Payment verification failed");
        setTimeout(() => {
          navigate("/");
        }, 2000);
      }
    } catch (error) {
      console.error("Verification error:", error);
      setError("Failed to verify payment");
      toast.error("Failed to verify payment. Please contact support.");
      setTimeout(() => {
        navigate("/");
      }, 3000);
    } finally {
      setVerifying(false);
    }
  }

  useEffect(() => {
    if (!success || !orderId) {
      setError("Invalid verification parameters");
      toast.error("Invalid verification link");
      setTimeout(() => {
        navigate("/");
      }, 2000);
      return;
    }
    
    verifyPayment();
  }, [])

  if (error) {
    return (
      <div className='verify'>
        <div className="verify-error">
          <h2>Verification Failed</h2>
          <p>{error}</p>
          <p>Redirecting to home page...</p>
        </div>
      </div>
    );
  }

  return (
    <div className='verify'>
      <div className="verify-content">
        <div className="spinner"></div>
        <h2>Verifying Payment</h2>
        <p>Please wait while we verify your payment...</p>
      </div>
    </div>
  )
}

export default Verify
