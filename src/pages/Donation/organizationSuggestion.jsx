import "./OrganizationSuggestion.css";
import { useLocation, useNavigate } from "react-router-dom";

const OrganizationSuggestion = () => {

    const location = useLocation();
    const navigate = useNavigate();

    const { formData, organizations } = location.state || {};

    const donateHere = (organization) => {

        navigate("/donation-confirmation", {
            state: {
                formData,
                organization
            }
        });

    };

    return (

        <div className="suggestion-container">

            <h1>🤖 AI Recommended Organizations</h1>

            <p>
                Based on your donation, these organizations are the best match.
            </p>

            {organizations && organizations.length > 0 ? (

                organizations.map((org, index) => (

                    <div
                        className="suggestion-card"
                        key={org.id}
                    >

                        <h2>
                            {index === 0
                                ? "🥇 AI Best Match"
                                : index === 1
                                ? "🥈 Alternative"
                                : "🥉 Alternative"}
                        </h2>

                        <h3>{org.organization_name}</h3>

                        <p><strong>Category:</strong> {org.category}</p>

                        <p><strong>District:</strong> {org.district}</p>

                        <p><strong>Address:</strong> {org.address}</p>

                        <p><strong>Phone:</strong> {org.phone}</p>

                        <p>{org.description}</p>

                        <button onClick={() => donateHere(org)}>
                            Donate Here
                        </button>

                    </div>

                ))

            ) : (

                <h3>No organizations found.</h3>

            )}

        </div>

    );

};

export default OrganizationSuggestion;