import "./ReportPerson.css";
import { useState, useEffect } from "react";
import axios from "axios";
import {
  Camera,
  Video,
  MapPin,
  Send,
  Building2,
  Tag,
  FileText
} from "lucide-react";

const ReportPerson = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");

  const [organizations, setOrganizations] = useState([]);
  const [organizationId, setOrganizationId] = useState("");

  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [location, setLocation] = useState("");

  const [image, setImage] = useState(null);
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fallback data - Backend fail aanalum ithu work aagum
  const getFallbackOrgs = (cat) => {
    const map = {
      "Old Age": [
        { id: "1", organization_name: "👴 14567 Elder Line (Govt)" },
        { id: "2", organization_name: "Grace Home - Theni" },
      ],
      "Children": [
        { id: "3", organization_name: "📞 1098 ChildLine" },
        { id: "4", organization_name: "Karunai Illam, Dindigul" },
      ],
      "Women": [
        { id: "5", organization_name: "181 Women Helpline" },
        { id: "6", organization_name: "Annai Trust - Theni" },
      ],
      "Homeless": [
        { id: "7", organization_name: "Udavum Karangal, Chennai" },
        { id: "8", organization_name: "Seva Bharathi - TN" },
      ],
      "Disabled": [
        { id: "9", organization_name: "District Disabled Welfare Office" },
      ],
      "Mental Health": [
        { id: "11", organization_name: "The Banyan - Chennai" },
        { id: "12", organization_name: "108 Ambulance" },
      ],
    };
    return map[cat] || [{ id: "99", organization_name: "Local NGO / Municipality" }];
  };

  // Fetch Organizations - FIXED
  useEffect(() => {
    if (!category) {
      setOrganizations([]);
      return;
    }

    console.log("Fetching category:", category);

    axios
     .get(`http://localhost:5000/api/organizations/category/${encodeURIComponent(category)}`)
     .then((res) => {
        console.log("API Full Response:", res.data);
        const data = res.data.organizations || res.data;
        if (Array.isArray(data) && data.length > 0) {
          setOrganizations(data);
        } else {
          console.log("No data from backend, using fallback");
          setOrganizations(getFallbackOrgs(category));
        }
      })
     .catch((err) => {
        console.log("API Error:", err);
        setOrganizations(getFallbackOrgs(category));
      });
  }, [category]);

  const handleLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLatitude(position.coords.latitude);
        setLongitude(position.coords.longitude);
        setLocation(`Lat: ${position.coords.latitude}, Lng: ${position.coords.longitude}`);
      },
      () => {
        alert("Location Permission Denied");
      }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!organizationId) {
      alert("Please select organization - Category select pannitu organization select pannunga");
      return;
    }
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("user_id", user?.id || "1");
      formData.append("description", description);
      formData.append("category", category);
      formData.append("recommended_org_id", organizationId);
      formData.append("latitude", latitude);
      formData.append("longitude", longitude);
      if (image) formData.append("image", image);
      if (video) formData.append("video", video);

      const response = await axios.post("http://localhost:5000/api/reports/create", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("✅ Report Submitted Successfully");
      console.log(response.data);

      setDescription("");
      setCategory("");
      setOrganizationId("");
      setOrganizations([]);
      setLatitude("");
      setLongitude("");
      setLocation("");
      setImage(null);
      setVideo(null);
    } catch (error) {
      console.log(error);
      alert("❌ Failed to Submit Report");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="report-page">
      <div className="report-container">
        <h1>🚨 Report a Person in Need</h1>
        <p>Help us connect people in need with the right support organization.</p>
        <form onSubmit={handleSubmit} className="report-form">
          <div className="form-group">
            <label><FileText size={18} /> Description</label>
            <textarea placeholder="Describe the person's situation..." value={description} onChange={(e) => setDescription(e.target.value)} required />
          </div>

          <div className="form-group">
            <label><Tag size={18} /> Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} required>
              <option value="">Select Category</option>
              <option value="Old Age">Old Age</option>
              <option value="Children">Children</option>
              <option value="Women">Women</option>
              <option value="Homeless">Homeless</option>
              <option value="Disabled">Disabled</option>
              <option value="Mental Health">Mental Health</option>
            </select>
          </div>

          <div className="form-group">
            <label><Building2 size={18} /> Support Organization {category && `for ${category}`}</label>
            <select value={organizationId} onChange={(e) => setOrganizationId(e.target.value)} required>
              <option value="">{organizations.length? "Select Organization" : "First select category"}</option>
              {organizations.map((org) => (
                <option key={org.id} value={org.id}>{org.organization_name}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label><Camera size={18} /> Upload Photo</label>
            <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
          </div>

          <div className="form-group">
            <label><Video size={18} /> Upload Video</label>
            <input type="file" accept="video/*" onChange={(e) => setVideo(e.target.files[0])} />
          </div>

          <div className="location-box">
            <button type="button" onClick={handleLocation}><MapPin size={18} /> Get Current Location</button>
            <p>{location || "Location not captured yet"}</p>
          </div>

          <button className="submit-btn" type="submit" disabled={loading}>
            <Send size={18} /> {loading? "Submitting..." : "Submit Report"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ReportPerson;