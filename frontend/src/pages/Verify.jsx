import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const Verify = () => {
  const [params] = useSearchParams();
const navigate = useNavigate();
  const success = params.get("success");
  const orderId = params.get("orderId");

  useEffect(() => {
    const verifyPayment = async () => {
      try {
       const response = await axios.post(
          `${import.meta.env.VITE_BACKEND_URL}/api/order/verifystripe`,
          { success, orderId },
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        if (response.data.success) {
          navigate("/orders");
        }else{
          console.log("Payment verification failed:", response.data.message);
        }

      } catch (error) {
        console.log("verify error:", error.message);
      }
    };

    verifyPayment();
  }, []);

  return <div>Verifying payment...</div>;
};

export default Verify;