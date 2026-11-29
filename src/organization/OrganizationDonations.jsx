import { useEffect, useState } from "react";
import axios from "axios";

const OrganizationDonations = () => {

  const organization = JSON.parse(
    localStorage.getItem("organization")
  );

  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchDonations = async () => {

      try {

        const response = await axios.get(
          `http://localhost:5000/api/donation/organization/${organization.id}`
        );

        console.log(
          "Organization Donations:",
          response.data
        );

        setDonations(
          response.data.donations || []
        );

      } catch (error) {

        console.error(
          "Fetch Donations Error:",
          error
        );

      } finally {

        setLoading(false);

      }
    };

    if (organization?.id) {
      fetchDonations();
    } else {
      setLoading(false);
    }

  }, [organization?.id]);


  if (loading) {

    return (
      <div style={{ padding: "30px" }}>
        <h2>Loading Donation Requests...</h2>
      </div>
    );

  }


  return (

    <div style={{ padding: "30px" }}>

      <h1>🎁 Donation Requests</h1>

      <p>
        Donations received by{" "}
        <b>
          {organization?.organization_name}
        </b>
      </p>


      {donations.length === 0 ? (

        <div>

          <h3>📭 No Donation Requests</h3>

          <p>
            No donations have been received yet.
          </p>

        </div>

      ) : (

        <table
          border="1"
          cellPadding="12"
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "25px"
          }}
        >

          <thead>

            <tr>
              <th>ID</th>
              <th>Donor ID</th>
              <th>Category</th>
              <th>Item</th>
              <th>Quantity</th>
              <th>Condition</th>
              <th>Description</th>
              <th>Pickup Address</th>
              <th>Status</th>
            </tr>

          </thead>


          <tbody>

            {donations.map((donation) => (

              <tr key={donation.id}>

                <td>
                  #{donation.id}
                </td>

                <td>
                  {donation.donor_id}
                </td>

                <td>
                  {donation.donation_type}
                </td>

                <td>
                  {donation.item_name || "-"}
                </td>

                <td>
                  {donation.quantity || "-"}
                </td>

                <td>
                  {donation.condition_type || "-"}
                </td>

                <td>
                  {donation.description || "-"}
                </td>

                <td>
                  {donation.pickup_address || "-"}
                </td>

                <td>
                  {donation.status}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      )}

    </div>

  );

};

export default OrganizationDonations;