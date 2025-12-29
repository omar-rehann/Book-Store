import Nav from "./component/navbar/nav";
import Insert from "./component/insert/insert";
import { useEffect } from "react";
import {useDispatch,useSelector} from "react-redux"
import book from "./store/index"
import { getbook } from "./store/bookslice";
import { deletedata } from "./store/bookslice";


function App() {
  const {isloading,books}=useSelector((state)=> state.book)
  const dispatch=useDispatch();
  useEffect(()=>{
    dispatch(getbook())

  },[dispatch])
  return (
    <div className="App">
      <Nav/>
      <Insert isloading={isloading} books={books}  deletedata={deletedata}/>
    </div>
  );
}
export default App;
