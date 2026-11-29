import { useNavigate } from "react-router-dom";

const DonationSuccess = () => {

    const navigate = useNavigate();

    return (

        <div
            style={{
                textAlign:"center",
                marginTop:"100px"
            }}
        >

            <h1>🎉 Donation Submitted Successfully</h1>

            <h3>
                Thank you for supporting HopeLink.
            </h3>

            <button
                onClick={() => navigate("/")}
            >
                Go Home
            </button>

        </div>

    );

};

export default DonationSuccess;