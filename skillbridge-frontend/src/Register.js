import React,{useState} from "react";
import axios from "axios";

function Register(){

const [name,setName]=useState("");
const [email,setEmail]=useState("");
const [password,setPassword]=useState("");

const registerUser=(e)=>{
e.preventDefault();

const user={
name,
email,
password,
role:"STUDENT"
};

axios.post("https://skillbridge-backend-vza0.onrender.com/api/users/register",user)
.then(()=>{
alert("User Registered");
});
};

return(

<div>

<h2>User Register</h2>

<form onSubmit={registerUser}>

<input placeholder="Name"
onChange={(e)=>setName(e.target.value)}
/>

<br/><br/>

<input placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<br/><br/>

<input type="password"
placeholder="Password"
onChange={(e)=>setPassword(e.target.value)}
/>

<br/><br/>

<button type="submit">Register</button>

</form>

</div>

);

}

export default Register;