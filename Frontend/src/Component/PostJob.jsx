import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import './PostJob.css'
import img from '../assets/jobs.png'
function PostJob() {
const navigate = useNavigate();
const [job,setJob]=useState({
    title:"",
    company:"",
    category:"",
    location:"",
    description:"",
});
const handlechange =(e)=>{
    setJob({
        ...job,[e.target.name]:e.target.value
    })
}
const handleSubmit = async(e)=>{
    e.preventDefault()
    try {
        const res = await axios.post('http://localhost:1000/api/jobs',job)
       console.log(res.data);
       alert("Job added succesfully")
       navigate("/")
    } catch (error) {
        console.log(error);
        alert("Failed to add job. Please try again.");
    }
}
    return(
        <>
        <div>
            <h2 className="h2">Post a New Job</h2>
        <div className="post-sctn">
           
            <div className="post-inpt">
                
      <form onSubmit={handleSubmit}>
        
        <input type="text" name="title" id="" onChange={handlechange} value={job.title} placeholder="Title"/><br />
        <input type="text" name="company" id="" onChange={handlechange} value={job.company} placeholder="Company"/><br />
          <select
          name="category"
          value={job.category}
          onChange={handlechange}
        >
          <option value="">Select Category</option>
          <option value="Development">Development</option>
          <option value="Design">Design</option>
          <option value="Marketing">Marketing</option>
          <option value="Sales">Sales</option>
          <option value="Others">Others</option>
        </select><br />
        <input type="text" name="location" id="" onChange={handlechange} value={job.location} placeholder="Location"/><br />
        <textarea type="text" name="description" id="" onChange={handlechange} value={job.description} placeholder="Description"/><br />
        <button type="submit">Submit</button>
      </form>
      </div>
      <div className="post-img">
        <img src={img} alt="" />
      </div>
        </div>
        </div>
        </>
    )
}
export default PostJob