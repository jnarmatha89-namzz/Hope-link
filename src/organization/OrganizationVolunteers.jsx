import "./OrganizationVolunteers.css";

import { useEffect, useState } from "react";

import axios from "axios";

import {
  Phone,
  Mail,
  MapPin,
  Briefcase,
  Eye,
  UserRound,
  Navigation,
  Users,
  X,
  ShieldCheck,
} from "lucide-react";


const OrganizationVolunteers = () => {

  const [volunteers, setVolunteers] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [selectedVolunteer, setSelectedVolunteer] =
    useState(null);


  // ==================================================
  // FETCH VOLUNTEERS
  // ==================================================

  useEffect(() => {

    fetchVolunteers();

  }, []);


  const fetchVolunteers = async () => {

    try {

      setLoading(true);


      const organization =
        JSON.parse(
          localStorage.getItem(
            "organization"
          )
        );


      if (!organization?.id) {

        console.error(
          "Organization not found"
        );

        setVolunteers([]);

        return;

      }


      console.log(
        "Organization ID:",
        organization.id
      );


      const response =
        await axios.get(

          `http://localhost:5000/api/organizations/volunteers/${organization.id}`

        );


      console.log(
        "Volunteer Response:",
        response.data
      );


      setVolunteers(
        response.data.volunteers || []
      );


    } catch (error) {

      console.error(
        "Volunteer Fetch Error:",
        error
      );


      setVolunteers([]);


    } finally {

      setLoading(false);

    }

  };


  // ==================================================
  // VIEW VOLUNTEER ID
  // ==================================================

  const viewVolunteer = (
    volunteer
  ) => {

    setSelectedVolunteer(
      volunteer
    );

  };


  // ==================================================
  // CLOSE MODAL
  // ==================================================

  const closeVolunteerCard = () => {

    setSelectedVolunteer(null);

  };


  return (

    <div className="organization-volunteers-page">


      {/* ================= HEADER ================= */}

      <div className="volunteers-header">

        <div>

          <h1>
            Nearby Volunteers
          </h1>

          <p>
            Find and connect with volunteers
            near your organization
          </p>

        </div>


        <div className="volunteer-count">

          <Users size={20} />

          <span>
            {volunteers.length} Volunteers
          </span>

        </div>

      </div>



      {/* ================= LOADING ================= */}

      {loading && (

        <div className="volunteers-loading">

          <Users size={35} />

          <p>
            Loading nearby volunteers...
          </p>

        </div>

      )}



      {/* ================= EMPTY ================= */}

      {!loading &&
        volunteers.length === 0 && (

          <div className="no-volunteers">

            <div className="no-volunteer-icon">

              <Users size={42} />

            </div>


            <h2>
              No Nearby Volunteers
            </h2>


            <p>
              There are currently no volunteers
              available in your district.
            </p>

          </div>

        )}



      {/* ================= VOLUNTEER CARDS ================= */}

      {!loading &&
        volunteers.length > 0 && (

          <div className="volunteers-grid">


            {volunteers.map(
              (volunteer) => (

                <div
                  className="volunteer-card"
                  key={volunteer.id}
                >


                  {/* CARD TOP */}

                  <div className="volunteer-card-top">


                    <div className="volunteer-photo">

                      {volunteer.photo ? (

                        <img
                          src={
                            `http://localhost:5000${volunteer.photo}`
                          }
                          alt={
                            volunteer.fullname
                          }
                        />

                      ) : (

                        <div className="volunteer-placeholder">

                          {volunteer.fullname
                            ?.charAt(0)
                            ?.toUpperCase() || "V"}

                        </div>

                      )}

                    </div>


                    <div className="volunteer-basic">

                      <h2>
                        {volunteer.fullname ||
                          "-"}
                      </h2>


                      <span className="volunteer-id">

                        VLT-
                        {String(
                          volunteer.id
                        ).padStart(3, "0")}

                      </span>

                    </div>

                  </div>



                  {/* DETAILS */}

                  <div className="volunteer-details">


                    {/* EMAIL */}

                    <div className="detail-row">

                      <Mail size={17} />

                      <div>

                        <span>
                          Email
                        </span>

                        <strong>
                          {volunteer.email ||
                            "-"}
                        </strong>

                      </div>

                    </div>



                    {/* PHONE */}

                    <div className="detail-row">

                      <Phone size={17} />

                      <div>

                        <span>
                          Phone
                        </span>

                        <strong>
                          {volunteer.phone ||
                            "-"}
                        </strong>

                      </div>

                    </div>



                    {/* DISTRICT */}

                    <div className="detail-row">

                      <MapPin size={17} />

                      <div>

                        <span>
                          District
                        </span>

                        <strong>
                          {volunteer.district ||
                            "-"}
                        </strong>

                      </div>

                    </div>



                    {/* ORGANIZATION */}

                    <div className="detail-row">

                      <Briefcase size={17} />

                      <div>

                        <span>
                          Organization
                        </span>

                        <strong>
                          {volunteer.organization ||
                            "-"}
                        </strong>

                      </div>

                    </div>



                    {/* SKILLS */}

                    <div className="detail-row">

                      <UserRound size={17} />

                      <div>

                        <span>
                          Skills
                        </span>

                        <strong>
                          {volunteer.skills ||
                            "-"}
                        </strong>

                      </div>

                    </div>



                    {/* AVAILABILITY */}

                    {volunteer.availability && (

                      <div className="detail-row">

                        <Navigation
                          size={17}
                        />

                        <div>

                          <span>
                            Availability
                          </span>

                          <strong>
                            {
                              volunteer.availability
                            }
                          </strong>

                        </div>

                      </div>

                    )}

                  </div>



                  {/* STATUS */}

                  <div className="volunteer-status">

                    <span></span>

                    Available Volunteer

                  </div>



                  {/* VIEW ID */}

                  <button
                    className="view-volunteer-btn"
                    onClick={() =>
                      viewVolunteer(
                        volunteer
                      )
                    }
                  >

                    <Eye size={18} />

                    View Volunteer ID

                  </button>


                </div>

              )
            )}

          </div>

        )}



      {/* ==================================================
          VOLUNTEER ID MODAL
      ================================================== */}

      {selectedVolunteer && (

        <div
          className="volunteer-modal-overlay"
          onClick={
            closeVolunteerCard
          }
        >


          <div
            className="volunteer-id-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >


            {/* MODAL HEADER */}

            <div className="modal-header">

              <div>

                <h2>
                  Hope<span>Link</span>
                </h2>

                <p>
                  Volunteer ID Card
                </p>

              </div>


              <button
                className="modal-close"
                onClick={
                  closeVolunteerCard
                }
              >

                <X size={22} />

              </button>

            </div>



            {/* PROFILE */}

            <div className="modal-profile">


              <div className="modal-photo">

                {selectedVolunteer.photo ? (

                  <img
                    src={
                      `http://localhost:5000${selectedVolunteer.photo}`
                    }
                    alt={
                      selectedVolunteer.fullname
                    }
                  />

                ) : (

                  <div className="modal-placeholder">

                    {selectedVolunteer.fullname
                      ?.charAt(0)
                      ?.toUpperCase() || "V"}

                  </div>

                )}

              </div>


              <h2>
                {
                  selectedVolunteer.fullname
                }
              </h2>


              <span>

                VLT-
                {String(
                  selectedVolunteer.id
                ).padStart(3, "0")}

              </span>

            </div>



            {/* DETAILS */}

            <div className="modal-details">


              <div>

                <span>
                  Email
                </span>

                <strong>
                  {
                    selectedVolunteer.email ||
                    "-"
                  }
                </strong>

              </div>


              <div>

                <span>
                  Phone
                </span>

                <strong>
                  {
                    selectedVolunteer.phone ||
                    "-"
                  }
                </strong>

              </div>


              <div>

                <span>
                  District
                </span>

                <strong>
                  {
                    selectedVolunteer.district ||
                    "-"
                  }
                </strong>

              </div>


              <div>

                <span>
                  Organization
                </span>

                <strong>
                  {
                    selectedVolunteer.organization ||
                    "-"
                  }
                </strong>

              </div>


              <div>

                <span>
                  Skills
                </span>

                <strong>
                  {
                    selectedVolunteer.skills ||
                    "-"
                  }
                </strong>

              </div>


              {selectedVolunteer.availability && (

                <div>

                  <span>
                    Availability
                  </span>

                  <strong>
                    {
                      selectedVolunteer.availability
                    }
                  </strong>

                </div>

              )}

            </div>



            {/* ACTIVE STATUS */}

            <div className="modal-status">

              <ShieldCheck
                size={18}
              />

              ACTIVE VOLUNTEER

            </div>



            <button
              className="close-modal-btn"
              onClick={
                closeVolunteerCard
              }
            >
              Close
            </button>


          </div>

        </div>

      )}

    </div>

  );

};


export default OrganizationVolunteers;