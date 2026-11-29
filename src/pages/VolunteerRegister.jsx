import "./VolunteerRegister.css";
import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const VolunteerRegister = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    district: "",
    organization: "",
    skills: "",
    photo: null
  });

  // =========================
  // HANDLE INPUT CHANGE
  // =========================

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };


  // =========================
  // HANDLE PHOTO
  // =========================

  const handlePhotoChange = (e) => {

    const file = e.target.files[0];

    if (file) {

      setFormData({
        ...formData,
        photo: file
      });

    }

  };


  // =========================
  // SUBMIT
  // =========================

  const handleSubmit = async (e) => {

    e.preventDefault();

    // Password validation

    if (
      formData.password !==
      formData.confirmPassword
    ) {

      alert("Passwords do not match");

      return;

    }


    // Photo validation

    if (!formData.photo) {

      alert("Please upload your photo");

      return;

    }


    try {

      const data = new FormData();

      data.append(
        "fullname",
        formData.fullname
      );

      data.append(
        "email",
        formData.email
      );

      data.append(
        "phone",
        formData.phone
      );

      data.append(
        "password",
        formData.password
      );

      data.append(
        "district",
        formData.district
      );

      data.append(
        "organization",
        formData.organization
      );

      data.append(
        "skills",
        formData.skills
      );

      data.append(
        "photo",
        formData.photo
      );


      const response = await axios.post(
        "http://localhost:5000/api/volunteer/register",
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );


      alert(response.data.message);

      navigate("/volunteer-login");


    } catch (error) {

      console.error(
        "Volunteer Registration Error:",
        error
      );

      alert(
        error.response?.data?.message ||
        "Registration Failed"
      );

    }

  };


  return (

    <div className="volunteer-register">

      <div className="register-card">

        <h1>
          Volunteer Registration
        </h1>

        <p>
          Become a HopeLink Volunteer and help people in need.
        </p>


        <form onSubmit={handleSubmit}>


          {/* =========================
              PHOTO
          ========================= */}

          <div className="photo-upload">

            <label>
              Volunteer Photo
            </label>

            <input
              type="file"
              name="photo"
              accept="image/*"
              onChange={handlePhotoChange}
              required
            />

            {formData.photo && (

              <p className="photo-name">

                Selected: {formData.photo.name}

              </p>

            )}

          </div>


          {/* FULL NAME */}

          <input
            type="text"
            name="fullname"
            placeholder="Full Name"
            value={formData.fullname}
            onChange={handleChange}
            required
          />


          {/* EMAIL */}

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />


          {/* PHONE */}

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />


          {/* PASSWORD */}

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />


          {/* CONFIRM PASSWORD */}

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />


          {/* DISTRICT */}

          <input
            type="text"
            name="district"
            placeholder="District"
            value={formData.district}
            onChange={handleChange}
            required
          />


          {/* ORGANIZATION */}

          <input
            type="text"
            name="organization"
            placeholder="Organization (Optional)"
            value={formData.organization}
            onChange={handleChange}
          />


          {/* SKILLS */}

          <input
            type="text"
            name="skills"
            placeholder="Skills (Medical, Rescue, Food...)"
            value={formData.skills}
            onChange={handleChange}
          />


          {/* REGISTER BUTTON */}

          <button type="submit">

            Register as Volunteer

          </button>

        </form>


        {/* LOGIN */}

        <div className="login-link">

          Already Registered?

          {" "}

          <Link to="/volunteer-login">

            Login

          </Link>

        </div>

      </div>

    </div>

  );

};

export default VolunteerRegister;