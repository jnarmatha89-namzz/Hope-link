import "./Profile.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Shield,
  LogOut,
  Edit
} from "lucide-react";


const Profile = () => {


  const navigate = useNavigate();


  const user = JSON.parse(
    localStorage.getItem("user")
  );


  const [editMode,setEditMode] = useState(false);



  const [name,setName] = useState(
    user?.fullname || ""
  );




  const logout = ()=>{


    localStorage.removeItem("token");

    localStorage.removeItem("user");

    navigate("/login");


  };





  return (

    <div className="profile-page">


      <div className="profile-card">



        <div className="profile-avatar">

          {user?.fullname?.charAt(0)}

        </div>





        {
          editMode ?

          (

            <input

              className="name-input"

              value={name}

              onChange={
                (e)=>setName(e.target.value)
              }

            />

          )


          :

          (

            <h1>
              {user?.fullname}
            </h1>

          )

        }





        <div className="profile-info">


          <div>

            <Mail/>

            <p>
              {user?.email}
            </p>

          </div>





          <div>

            <Shield/>

            <p>
              Role : {user?.role}
            </p>

          </div>



          <div>

            <User/>

            <p>
              User ID : {user?.id}
            </p>

          </div>



        </div>






        <button

        className="edit-btn"

        onClick={()=>setEditMode(!editMode)}

        >

          <Edit size={18}/>

          {
            editMode
            ?
            "Save"
            :
            "Edit Profile"
          }


        </button>






        <button

        className="logout-btn"

        onClick={logout}

        >

          <LogOut size={18}/>

          Logout


        </button>



      </div>


    </div>

  );

};


export default Profile;