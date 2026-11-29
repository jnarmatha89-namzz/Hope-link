import "./VolunteerProfile.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ArrowLeft, Pencil, ShieldCheck } from "lucide-react";

const VolunteerProfile = () => {
  const navigate = useNavigate();

  const [volunteer, setVolunteer] = useState(null);
  const [photo, setPhoto] = useState(null);
  const [saving, setSaving] = useState(false);

  // ================= LOAD VOLUNTEER =================

  useEffect(() => {
    const storedVolunteer = localStorage.getItem("volunteer");

    if (!storedVolunteer) {
      navigate("/volunteer-login");
      return;
    }

    setVolunteer(JSON.parse(storedVolunteer));
  }, [navigate]);

  // ================= PHOTO CHANGE =================

  const handlePhotoChange = (e) => {
    const selectedPhoto = e.target.files[0];

    if (selectedPhoto) {
      setPhoto(selectedPhoto);
    }
  };

  // ================= SAVE PHOTO =================

  const handlePhotoUpload = async () => {
    if (!photo || !volunteer?.id) return;

    try {
      setSaving(true);

      const data = new FormData();

      data.append("fullname", volunteer.fullname || "");
      data.append("phone", volunteer.phone || "");
      data.append("district", volunteer.district || "");
      data.append("organization", volunteer.organization || "");
      data.append("skills", volunteer.skills || "");
      data.append("photo", photo);

      const response = await axios.put(
        `http://localhost:5000/api/volunteer/${volunteer.id}`,
        data
      );

      localStorage.setItem(
        "volunteer",
        JSON.stringify(response.data.volunteer)
      );

      setVolunteer(response.data.volunteer);
      setPhoto(null);

      alert("✅ Profile Photo Updated Successfully");

    } catch (error) {
      console.error("Photo Update Error:", error);

      alert(
        error.response?.data?.message ||
        "Photo Update Failed"
      );
    } finally {
      setSaving(false);
    }
  };

  // ================= LOADING =================

  if (!volunteer) {
    return (
      <div className="profile-loading">
        Loading...
      </div>
    );
  }

  // ================= PHOTO PREVIEW =================

  const previewPhoto = photo
    ? URL.createObjectURL(photo)
    : volunteer.photo
      ? `http://localhost:5000${volunteer.photo}`
      : null;

  return (
    <div className="volunteer-profile-page">

      {/* BACK BUTTON */}

      <button
        className="profile-back-btn"
        onClick={() => navigate("/volunteer-dashboard")}
      >
        <ArrowLeft size={18} />
        Back to Dashboard
      </button>


      {/* ================= ID CARD ================= */}

      <div className="volunteer-id-card">

        {/* CARD TOP */}

        <div className="id-card-top">

          <div className="brand-section">

            <div className="brand-logo">
              H
            </div>

            <div>
              <h2>Hope<span>Link</span></h2>

              <p>
                Social Impact Network
              </p>
            </div>

          </div>


          <div className="id-title">
            <span>VOLUNTEER</span>
            <strong>ID CARD</strong>
          </div>

        </div>


        {/* BLUE LINE */}

        <div className="card-line"></div>


        {/* ================= CARD BODY ================= */}

        <div className="id-card-body">

          {/* PHOTO */}

          <div className="id-photo-section">

            <div className="id-photo-wrapper">

              {previewPhoto ? (
                <img
                  src={previewPhoto}
                  alt="Volunteer"
                />
              ) : (
                <div className="id-photo-placeholder">
                  {volunteer.fullname
                    ?.charAt(0)
                    ?.toUpperCase() || "V"}
                </div>
              )}

              {/* EDIT PHOTO */}

              <label className="id-photo-edit">

                <Pencil size={15} />

                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                />

              </label>

            </div>


            {/* SAVE NEW PHOTO */}

            {photo && (
              <button
                className="photo-save-btn"
                onClick={handlePhotoUpload}
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : "Save Photo"}
              </button>
            )}

          </div>


          {/* DETAILS */}

          <div className="id-details">

            <div className="id-field">

              <span>VOLUNTEER ID</span>

              <strong>
                VLT-{String(volunteer.id).padStart(3, "0")}
              </strong>

            </div>


            <div className="id-field">

              <span>FULL NAME</span>

              <strong>
                {volunteer.fullname || "-"}
              </strong>

            </div>


            <div className="id-field">

              <span>EMAIL</span>

              <strong>
                {volunteer.email || "-"}
              </strong>

            </div>


            <div className="id-field">

              <span>PHONE</span>

              <strong>
                {volunteer.phone || "-"}
              </strong>

            </div>


            <div className="id-field">

              <span>DISTRICT</span>

              <strong>
                {volunteer.district || "-"}
              </strong>

            </div>


            <div className="id-field">

              <span>ORGANIZATION</span>

              <strong>
                {volunteer.organization || "-"}
              </strong>

            </div>


            <div className="id-field skills-field">

              <span>SKILLS</span>

              <strong>
                {volunteer.skills || "-"}
              </strong>

            </div>

          </div>

        </div>


        {/* ================= STATUS ================= */}

        <div className="volunteer-status">

          <ShieldCheck size={19} />

          <span>
            ACTIVE VOLUNTEER
          </span>

        </div>


        {/* ================= FOOTER ================= */}

        <div className="id-card-footer">

          <span>
            HopeLink Volunteer Network
          </span>

          <strong>
            Serve • Support • Save
          </strong>

        </div>

      </div>


      {/* INFORMATION */}

      <p className="card-note">
        This digital ID card can be presented to registered
        HopeLink organizations for volunteer verification.
      </p>

    </div>
  );
};

export default VolunteerProfile;