import { useEffect, useState } from "react";
import axios from "axios";
import "./Donation.css";

const Donation = () => {

  const [organizations, setOrganizations] = useState([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    organization_id: "",
    donation_type: "money",
    amount: "",
    message: ""
  });

  // =========================
  // GET OLD AGE ORGANIZATIONS
  // =========================

  useEffect(() => {

    const fetchOrganizations = async () => {

      try {

        const response = await axios.get(
          "http://localhost:5000/api/organizations/category/Old%20Age"
        );

        console.log(
          "🏢 Organizations:",
          response.data.organizations
        );

        setOrganizations(
          response.data.organizations || []
        );

      } catch (error) {

        console.error(
          "❌ Organization Fetch Error:",
          error
        );

      }

    };

    fetchOrganizations();

  }, []);


  // =========================
  // HANDLE INPUT CHANGE
  // =========================

  const handleChange = (e) => {

    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));

  };


  // =========================
  // SUBMIT DONATION
  // =========================

  const handleSubmit = async (e) => {

    e.preventDefault();

    // =========================
    // GET LOGGED-IN USER
    // =========================

    const storedUser =
      localStorage.getItem("user");

    console.log(
      "🔥 Stored User:",
      storedUser
    );

    if (!storedUser) {

      alert("Please login first");

      return;
    }

    let user;

    try {

      user = JSON.parse(storedUser);

    } catch (error) {

      console.error(
        "❌ User JSON Error:",
        error
      );

      alert("User login data is invalid. Please login again.");

      return;
    }

    console.log(
      "🔥 Logged User:",
      user
    );

    console.log(
      "🔥 User ID:",
      user?.id
    );


    // =========================
    // VALIDATE USER ID
    // =========================

    if (!user?.id) {

      alert(
        "User ID not found. Please logout and login again."
      );

      return;
    }


    // =========================
    // VALIDATE ORGANIZATION
    // =========================

    if (!form.organization_id) {

      alert(
        "Please select an organization"
      );

      return;
    }


    // =========================
    // VALIDATE AMOUNT
    // =========================

    if (!form.amount) {

      alert(
        "Please enter donation amount"
      );

      return;
    }


    if (Number(form.amount) <= 0) {

      alert(
        "Donation amount must be greater than 0"
      );

      return;
    }


    try {

      setLoading(true);


      // =========================
      // DONATION DATA
      // =========================

      const donationData = {

        donor_id: Number(user.id),

        organization_id:
          Number(form.organization_id),

        donation_type:
          "money",

        amount:
          Number(form.amount),

        message:
          form.message.trim() || null

      };


      console.log(
        "🚀 Donation Data:",
        donationData
      );


      // =========================
      // API REQUEST
      // =========================

      const response = await axios.post(

        "http://localhost:5000/api/donation",

        donationData

      );


      console.log(
        "✅ Donation Response:",
        response.data
      );


      // =========================
      // SUCCESS
      // =========================

      if (response.data.success) {

        alert(
          "✅ Donation Submitted Successfully!"
        );


        // Reset form

        setForm({

          organization_id: "",

          donation_type: "money",

          amount: "",

          message: ""

        });

      }

    } catch (error) {

      console.error(
        "❌ Donation Error:",
        error
      );


      console.error(
        "❌ Server Response:",
        error.response?.data
      );


      alert(

        error.response?.data?.message ||

        "❌ Donation Failed"

      );

    } finally {

      setLoading(false);

    }

  };


  // =========================
  // UI
  // =========================

  return (

    <div className="donation-page">

      <div className="donation-container">


        {/* HEADER */}

        <div className="donation-header">

          <h1>
            Make a Donation ❤️
          </h1>

          <p>
            Your support can make a difference
            in someone's life.
          </p>

        </div>


        {/* FORM */}

        <form
          className="donation-form"
          onSubmit={handleSubmit}
        >


          {/* ORGANIZATION */}

          <label>
            Select Organization
          </label>

          <select

            name="organization_id"

            value={form.organization_id}

            onChange={handleChange}

            required

          >

            <option value="">
              Select Organization
            </option>


            {organizations.map(
              (organization) => (

                <option

                  key={organization.id}

                  value={organization.id}

                >

                  {organization.organization_name}

                </option>

              )
            )}

          </select>


          {/* DONATION TYPE */}

          <label>
            Donation Type
          </label>

          <select

            name="donation_type"

            value={form.donation_type}

            onChange={handleChange}

          >

            <option value="money">
              Money
            </option>

          </select>


          {/* AMOUNT */}

          <label>
            Amount
          </label>

          <input

            type="number"

            name="amount"

            placeholder="Enter donation amount"

            value={form.amount}

            onChange={handleChange}

            min="1"

            required

          />


          {/* MESSAGE */}

          <label>
            Message
          </label>

          <textarea

            name="message"

            placeholder="Write a message..."

            value={form.message}

            onChange={handleChange}

            rows="4"

          />


          {/* SUBMIT BUTTON */}

          <button

            type="submit"

            disabled={loading}

          >

            {loading
              ? "Submitting..."
              : "Donate Now ❤️"}

          </button>


        </form>

      </div>

    </div>

  );

};

export default Donation;