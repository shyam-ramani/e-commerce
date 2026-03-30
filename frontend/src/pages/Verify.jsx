import React, { useEffect, useContext } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { ShopContext } from "../context/Shop.context.jsx";

const Verify = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const { backendUrl, token, setCartItems } = useContext(ShopContext);

  useEffect(() => {
    const success = searchParams.get("success");
    const orderId = searchParams.get("orderId");

    const verifyPayment = async () => {
      try {
        const res = await axios.post(
          `${backendUrl}/api/order/verifyStripePayment`,
          {
            orderId,
            success,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (res.data.success) {
          setCartItems({});
          navigate("/orders");
        } else {
          navigate("/cart");
        }
      } catch (error) {
        console.log(error);
        navigate("/");
      }
    };

    if (orderId) verifyPayment();
  }, []);

  return (
    <div className="flex justify-center items-center h-screen text-xl">
      Verifying Payment...
    </div>
  );
};

export default Verify;