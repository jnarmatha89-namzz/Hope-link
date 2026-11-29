import "./Dashboard.css";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import {
  Bell,
  User,
  FileText,
  PlusCircle,
  LogOut,
  CheckCircle,
  Clock,
  Heart,
} from "lucide-react";


const Dashboard = () => {


  const navigate = useNavigate();


  const user = JSON.parse(
    localStorage.getItem("user")
  );



  const [stats, setStats] = useState({

    total:0,
    pending:0,
    verified:0,
    rescued:0

  });



  const [reports,setReports] = useState([]);




  // Fetch Dashboard Data

  useEffect(()=>{


    const fetchDashboard = async()=>{


      try{


        // Stats API

        const statsResponse = await axios.get(

          `http://localhost:5000/api/dashboard/${user.id}`

        );


        setStats(statsResponse.data);



        // Recent Reports API

        const reportsResponse = await axios.get(

          `http://localhost:5000/api/reports/user/${user.id}`

        );


        setReports(
          reportsResponse.data.slice(0,5)
        );


      }
      catch(error){

        console.log(
          "Dashboard Error:",
          error
        );

      }


    };



    if(user?.id){

      fetchDashboard();

    }


  },[]);





  const logout = ()=>{


    localStorage.removeItem("token");

    localStorage.removeItem("user");

    navigate("/login");


  };






  return (


    <div className="dashboard">



      {/* Sidebar */}

      <aside className="sidebar">


        <h2>
          Hope<span>Link</span>
        </h2>



        <button
        onClick={()=>navigate("/report")}
        >

          <PlusCircle size={20}/>

          Report Person

        </button>





        <button
        onClick={()=>navigate("/myreports")}
        >

          <FileText size={20}/>

          My Reports

        </button>





        <button
        onClick={()=>navigate("/profile")}
        >

          <User size={20}/>

          Profile

        </button>





        <button
        className="logout"
        onClick={logout}
        >

          <LogOut size={20}/>

          Logout

        </button>



      </aside>





      {/* Main Content */}


      <div className="main-content">



        <header className="topbar">


          <div>

            <h1>
              Welcome, {user?.fullname} 👋
            </h1>


            <p>
              {user?.email}
            </p>


          </div>





          <div className="top-icons">


            <Bell/>


            <div className="avatar">

              {user?.fullname?.charAt(0)}

            </div>


          </div>



        </header>







        {/* Statistics Cards */}



        <div className="cards">



          <div className="card">

            <FileText/>

            <h3>
              Total Reports
            </h3>


            <h2>
              {stats.total}
            </h2>


          </div>






          <div className="card">


            <Clock color="orange"/>


            <h3>
              Pending
            </h3>


            <h2>
              {stats.pending}
            </h2>


          </div>







          <div className="card">


            <CheckCircle color="green"/>


            <h3>
              Verified
            </h3>


            <h2>
              {stats.verified}
            </h2>


          </div>







          <div className="card">


            <Heart color="red"/>


            <h3>
              Rescued
            </h3>


            <h2>
              {stats.rescued}
            </h2>


          </div>




        </div>









        {/* Recent Activity */}



        <div className="activity">


          <h2>
            Recent Activity
          </h2>





          <table>


            <thead>

              <tr>

                <th>
                  Description
                </th>


                <th>
                  Status
                </th>


                <th>
                  Date
                </th>


              </tr>


            </thead>






            <tbody>



            {

              reports.length === 0 ?


              (

                <tr>

                  <td colSpan="3">

                    No Reports Found

                  </td>


                </tr>

              )



              :



              reports.map((report)=>(


                <tr key={report.id}>


                  <td>

                    {report.description}

                  </td>




                  <td
                  className={
                    report.status.toLowerCase()
                  }
                  >

                    {report.status}

                  </td>




                  <td>

                    {
                      new Date(
                        report.created_at
                      ).toLocaleDateString()
                    }


                  </td>



                </tr>


              ))


            }



            </tbody>



          </table>



        </div>





      </div>



    </div>


  );

};



export default Dashboard;