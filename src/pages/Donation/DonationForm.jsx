import "./Donation.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const DonationForm = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({

    fullname: "",
    phone: "",
    address: "",
    gender: "",
    category: "",
    item_name: "",
    quantity: "",
    description: "",
    image: null

  });

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData({

      ...formData,
      [name]: value

    });

  };

  const handleImage = (e) => {

    setFormData({

      ...formData,
      image: e.target.files[0]

    });

  };

  // ===========================
  // FIND BEST ORGANIZATION
  // ===========================

  const nextStep = async () => {

    try {

      const response = await axios.post(

        "http://localhost:5000/api/recommendation",

        {

          category: formData.category

        }

      );

      navigate("/organization-suggestion", {

        state: {

          formData,

          organizations: response.data.recommendations

        }

      });

    }

    catch (error) {

      console.log(error);

      alert("Unable to fetch recommendations.");

    }

  };

  return (

    <div className="donation-form-container">

      <h1>Donation Form</h1>

      <input
        type="text"
        name="fullname"
        placeholder="Full Name"
        onChange={handleChange}
      />

      <input
        type="text"
        name="phone"
        placeholder="Phone Number"
        onChange={handleChange}
      />

      <textarea
        name="address"
        placeholder="Pickup Address"
        onChange={handleChange}
      ></textarea>

      <select
        name="gender"
        onChange={handleChange}
      >

        <option value="">Select Gender</option>

        <option>Male</option>

        <option>Female</option>

        <option>Other</option>

      </select>

      <select
        name="category"
        onChange={handleChange}
      >

        <option value="">Donation Category</option>

        <option value="Children">Children</option>

        <option value="Old Age">Old Age</option>

        <option value="Women">Women</option>

        <option value="Disabled">Disabled</option>

        <option value="Medical">Medical</option>

      </select>

      <input
        type="text"
        name="item_name"
        placeholder="Donation Item"
        onChange={handleChange}
      />

      <input
        type="text"
        name="quantity"
        placeholder="Quantity"
        onChange={handleChange}
      />

      <textarea
        name="description"
        placeholder="Description"
        onChange={handleChange}
      ></textarea>

      <input
        type="file"
        onChange={handleImage}
      />

      <button onClick={nextStep}>

        Find Best Organization

      </button>

    </div>

  );

};

export default DonationForm;