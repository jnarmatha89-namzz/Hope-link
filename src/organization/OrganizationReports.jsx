import {useEffect,useState} from "react";
import axios from "axios";

const OrganizationReports=()=>{

const organization=JSON.parse(

localStorage.getItem("organization")

);

const [reports,setReports]=useState([]);

useEffect(()=>{

const loadReports=async()=>{

const res=await axios.get(

`http://localhost:5000/api/organizations/reports/${organization.district}`

);

setReports(res.data);

};

loadReports();

},[]);

return(

<div>

<h1>

Citizen Reports

</h1>

<table>

<thead>

<tr>

<th>Description</th>

<th>Status</th>

<th>Date</th>

</tr>

</thead>

<tbody>

{

reports.map(report=>(

<tr key={report.id}>

<td>{report.description}</td>

<td>{report.status}</td>

<td>

{new Date(report.created_at).toLocaleDateString()}

</td>

</tr>

))

}

</tbody>

</table>

</div>

);

};

export default OrganizationReports;