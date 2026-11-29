import { useLocation, useNavigate } from "react-router-dom";

const DonationConfirmation = () => {

    const location = useLocation();
    const navigate = useNavigate();

    const data = location.state;

    if (!data) {
        return (
            <div style={{ padding: "30px" }}>
                <h2>No Donation Data Found</h2>

                <button onClick={() => navigate("/donation-form")}>
                    Go Back
                </button>
            </div>
        );
    }

    const confirmDonation = async () => {

        try {

            // =========================
            // GET LOGGED-IN USER
            // =========================

            const storedUser =
                localStorage.getItem("user");

            if (!storedUser) {

                alert("Please login first");

                navigate("/login");

                return;
            }

            const user = JSON.parse(storedUser);

            console.log("🔥 Logged User:", user);

            if (!user?.id) {

                alert(
                    "User ID not found. Please login again."
                );

                navigate("/login");

                return;
            }


            // =========================
            // VALIDATE DATA
            // =========================

            if (!data.organization?.id) {

                alert("Organization not selected");

                return;
            }

            if (!data.formData?.category) {

                alert("Donation category is missing");

                return;
            }


            // =========================
            // DONATION DATA
            // =========================

            const donationData = {

                donor_id:
                    Number(user.id),

                organization_id:
                    Number(data.organization.id),

                donation_type:
                    data.formData.category,

                amount:
                    null,

                message:
                    data.formData.description || null,

                item_name:
                    data.formData.item_name || null,

                quantity:
                    data.formData.quantity || null,

                condition_type:
                    "Good",

                description:
                    data.formData.description || null,

                pickup_address:
                    data.formData.address || null

            };


            console.log(
                "🚀 Donation Data:",
                donationData
            );


            // =========================
            // SEND TO BACKEND
            // =========================

            const response = await fetch(
                "http://localhost:5000/api/donation",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(
                        donationData
                    )
                }
            );


            const result =
                await response.json();


            console.log(
                "✅ Server Response:",
                result
            );


            // =========================
            // SUCCESS
            // =========================

            if (response.ok && result.success) {

                alert(
                    "🎉 Donation Submitted Successfully!"
                );

                navigate(
                    "/donation-success"
                );

            } else {

                alert(
                    result.message ||
                    "Donation failed"
                );

            }

        } catch (error) {

            console.error(
                "❌ Donation Error:",
                error
            );

            alert(
                "❌ Something went wrong while submitting donation."
            );

        }

    };


    return (

        <div
            style={{
                padding: "30px",
                maxWidth: "700px",
                margin: "auto"
            }}
        >

            <h1>
                Confirm Donation ❤️
            </h1>

            <hr />


            {/* =========================
                ORGANIZATION
            ========================= */}

            <h2>
                {data.organization.organization_name}
            </h2>

            <p>
                <b>Category:</b>{" "}
                {data.organization.category}
            </p>

            <p>
                <b>District:</b>{" "}
                {data.organization.district}
            </p>

            <p>
                <b>Phone:</b>{" "}
                {data.organization.phone}
            </p>


            <hr />


            {/* =========================
                DONATION DETAILS
            ========================= */}

            <h3>
                Donation Details
            </h3>

            <p>
                <b>Donation Type:</b>{" "}
                {data.formData.category}
            </p>

            <p>
                <b>Item:</b>{" "}
                {data.formData.item_name}
            </p>

            <p>
                <b>Quantity:</b>{" "}
                {data.formData.quantity}
            </p>

            <p>
                <b>Description:</b>{" "}
                {data.formData.description || "No description"}
            </p>

            <p>
                <b>Pickup Address:</b>{" "}
                {data.formData.address}
            </p>


            <hr />


            {/* =========================
                BUTTONS
            ========================= */}

            <button
                onClick={() => navigate(-1)}
            >
                Cancel
            </button>


            <button
                onClick={confirmDonation}
                style={{
                    marginLeft: "20px"
                }}
            >
                Confirm Donation ❤️
            </button>

        </div>

    );

};

export default DonationConfirmation;