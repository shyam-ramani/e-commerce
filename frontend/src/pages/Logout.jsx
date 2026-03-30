import React, { useEffect, useContext } from "react";
import { ShopContext } from "../context/Shop.context";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const { setToken } = useContext(ShopContext);
  const navigate = useNavigate();

  useEffect(() => {
    setToken("");
    localStorage.removeItem("token");
    navigate("/login");
  }, []);

  return null;
};

export default Logout;