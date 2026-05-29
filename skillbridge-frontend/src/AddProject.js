import React, { useState } from "react";
import axios from "axios";

function AddProject(){

const [title,setTitle]=useState("");
const [description,setDescription]=useState("");
const [skills,setSkills]=useState("");
const [deadline,setDeadline]=useState("");

const submitProject=(e)=>{
e.preventDefault();

const project={
title,
description,
skills,
deadline
};

axios.post("https://skillbridge-backend-vza0.onrender.com",project)
.then(()=>{
alert("Project Added");
window.location.reload();
});
};

return(
<div>

<h2>Add Project</h2>

<form onSubmit={submitProject}>

<input placeholder="Title"
onChange={(e)=>setTitle(e.target.value)}
/>

<br/><br/>

<input placeholder="Description"
onChange={(e)=>setDescription(e.target.value)}
/>

<br/><br/>

<input placeholder="Skills"
onChange={(e)=>setSkills(e.target.value)}
/>

<br/><br/>

<input type="date"
onChange={(e)=>setDeadline(e.target.value)}
/>

<br/><br/>

<button type="submit">Add Project</button>

</form>

</div>
);

}

export default AddProject;