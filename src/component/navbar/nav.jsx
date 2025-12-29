import "../../styles/all.css"
import "./nav.css";
import book from "../../store/index";
import {useSelector} from "react-redux"
import Swal from "sweetalert2";
import { useEffect } from "react";



function Nav() {
  const {error}=useSelector((state)=>state.book);
  useEffect(()=>{
if(error){
   Swal.fire({
        icon: "error",
        title: "Server Error",
        text: "Server is down, please try again later",
        confirmButtonColor: "#d33",
      });
}
  },[error])
  return (
    <>
   {
      error && (
        <div>
          {error}
        </div>
      )
    }
    <nav className="nav">
      <div className="logo">
        <h4>BookApp Store</h4>
      </div>

      
    </nav>
     
    </>
    
  );
}

export default Nav;