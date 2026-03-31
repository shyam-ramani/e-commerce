import React, { useState } from "react";
import { assets } from "../assets/admin_assets/assets";
import axios from "axios";
import { toast } from "react-toastify";

const Add = ({ token }) => {
 const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [image, setImage] = useState([]);

  const [data, setData] = useState({
    name: "",
    description: "",
    category: "Men",
    subCategory: "Topwear",
    price: "",
    bestseller: false,
    sizes: []
  });

  const onChangeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setData((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {

      const formData = new FormData();

      formData.append("name", data.name);
      formData.append("description", data.description);
      formData.append("price", data.price);
      formData.append("category", data.category);
      formData.append("subCategory", data.subCategory);
      formData.append("bestseller", JSON.stringify(data.bestseller));
      formData.append("sizes", JSON.stringify(data.sizes));

      // append images
      for (let i = 0; i < image.length; i++) {
        formData.append("images", image[i]);
      }

      const response = await axios.post(
        backendUrl + "/api/products/add",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {

        toast.success(response.data.message);

        setData({
          name: "",
          description: "",
          category: "Men",
          subCategory: "Topwear",
          price: "",
          bestseller: false,
          sizes: []
        });

        setImage([]);

      } else {
        toast.error(response.data.message);
      }

    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="w-full max-w-2xl">

      <form onSubmit={onSubmitHandler} className="flex flex-col gap-4">

        {/* Upload Images */}
        <div>
          <p className="mb-2 font-medium">Upload Images</p>

          <label htmlFor="image">

            <img
              className="w-24 cursor-pointer"
              src={!image.length ? assets.upload_area : URL.createObjectURL(image[0])}
              alt=""
            />

            <input
              multiple
              onChange={(e) => setImage(e.target.files)}
              type="file"
              id="image"
              hidden
            />
          </label>

          {/* Preview All Images */}
          <div className="flex gap-2 mt-2">
            {image.length > 0 &&
              [...image].map((img, i) => (
                <img
                  key={i}
                  src={URL.createObjectURL(img)}
                  className="w-16 h-16 object-cover rounded border"
                  alt=""
                />
              ))}
          </div>

        </div>

        {/* Product Name */}
        <div>
          <p className="mb-2 font-medium">Product Name</p>

          <input
            name="name"
            value={data.name}
            onChange={onChangeHandler}
            className="w-full px-3 py-2 border rounded-md"
            type="text"
            placeholder="Type here"
            required
          />
        </div>

        {/* Description */}
        <div>
          <p className="mb-2 font-medium">Product Description</p>

          <textarea
            name="description"
            value={data.description}
            onChange={onChangeHandler}
            className="w-full px-3 py-2 border rounded-md"
            placeholder="Write description here"
            required
          />
        </div>

        {/* Category */}
        <div className="flex gap-4">

          <div>
            <p className="mb-2 font-medium">Category</p>

            <select
              name="category"
              value={data.category}
              onChange={onChangeHandler}
              className="px-3 py-2 border rounded-md"
            >
              <option value="Men">Men</option>
              <option value="Women">Women</option>
              <option value="Kids">Kids</option>
            </select>
          </div>

          <div>
            <p className="mb-2 font-medium">Sub Category</p>

            <select
              name="subCategory"
              value={data.subCategory}
              onChange={onChangeHandler}
              className="px-3 py-2 border rounded-md"
            >
              <option value="Topwear">Topwear</option>
              <option value="Bottomwear">Bottomwear</option>
              <option value="Winterwear">Winterwear</option>
            </select>
          </div>

        </div>

        {/* Price */}
        <div>
          <p className="mb-2 font-medium">Product Price</p>

          <input
            name="price"
            value={data.price}
            onChange={onChangeHandler}
            className="px-3 py-2 border rounded-md"
            type="number"
            placeholder="25"
            required
          />
        </div>

        {/* Sizes */}
        <div>
          <p className="mb-2 font-medium">Sizes</p>

          <div className="flex gap-3">

            {["S", "M", "L", "XL", "XXL"].map((size) => (
              <button
                type="button"
                key={size}
                onClick={() =>
                  setData(prev => ({
                    ...prev,
                    sizes: prev.sizes.includes(size)
                      ? prev.sizes.filter(item => item !== size)
                      : [...prev.sizes, size]
                  }))
                }
                className={`px-3 py-1 border rounded ${data.sizes.includes(size) ? "bg-black text-white" : ""
                  }`}
              >
                {size}
              </button>
            ))}

          </div>
        </div>

        {/* Bestseller */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={data.bestseller}
            onChange={() =>
              setData(prev => ({ ...prev, bestseller: !prev.bestseller }))
            }
          />
          <p>Add to bestseller</p>
        </div>

        {/* Submit */}
        <button
          className="w-32 py-3 mt-4 bg-black text-white rounded-md"
          type="submit"
        >
          ADD
        </button>

      </form>
    </div>
  );
};

export default Add;