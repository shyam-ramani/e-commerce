import React, { useEffect, useState } from "react";
import axios from "axios";
import { backendUrl } from "../App";
import { toast } from "react-toastify";

const List = ({ token }) => {

  const [list, setList] = useState([]);

  // Fetch products
  const fetchList = async () => {
    try {

      const response = await axios.get(backendUrl + "/api/products/list");
      console.log(response.data.products); 
      if (response.data.products) {
        setList(response.data.products);
      }

    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch products");
    }
  };

  // Remove product
  const removeProduct = async (id) => {
    try {

      const response = await axios.delete(
        backendUrl + `/api/products/remove/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.message) {
        toast.success(response.data.message);
        fetchList();
      }

    } catch (error) {
      console.log(error);
      toast.error("Failed to delete product");
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div className="flex flex-col gap-4">

      <h2 className="text-2xl font-semibold">All Products</h2>

      {/* Table Header */}
      <div className="grid grid-cols-[1fr_2fr_1fr_1fr_0.5fr] items-center py-2 px-4 border bg-gray-100 text-sm font-medium">
        <p>Image</p>
        <p>Name</p>
        <p>Category</p>
        <p>Price</p>
        <p>Action</p>
      </div>

      {list.map((item) => (
        <div
          key={item._id}
          className="grid grid-cols-[1fr_2fr_1fr_1fr_0.5fr] items-center py-2 px-4 border text-sm"
        >

          <img
            className="w-12 h-12 object-cover rounded"
           src={item.variants?.[0]?.images?.[0]}
            alt={item.name}
          />

          <p>{item.name}</p>

          <p>{item.category}</p>

          <p>${item.price}</p>

          <button
            onClick={() => removeProduct(item._id)}
            className="text-red-500 font-bold cursor-pointer"
          >
            X
          </button>

        </div>
      ))}

    </div>
  );
};

export default List;