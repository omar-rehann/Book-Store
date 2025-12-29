import "../../styles/all.css"
import "./insert.css";
import {useDispatch} from "react-redux"
import { useRef } from "react";
import { insertdata } from "../../store/bookslice";



function Insert({isloading,books,deletedata}) {
  const dispatch=useDispatch();

// insert data 
const title=useRef(null);
const price=useRef(null);
const description=useRef(null);
const handlesumbit=(e)=>{
  e.preventDefault();
  const data={
    title:title.current.value,
    price:price.current.value,
    description:description.current.value
  };
  dispatch(insertdata(data));
  title.current.value = "";
price.current.value = "";
description.current.value = "";


}
// get data from api 
const getdatafromserver = books.map(items => {
  return (
    <div className="book-item" key={items.id}>
   <div className="text">
       <h4 className="book-title">Name:{items.title}</h4>
      <h5 className="book-title">Price:{items.price}$</h5>
      <p className="book-title">Description:{items.description}</p>
   </div>

      <div className="book-actions">
        <button className="delete-btn"   onClick={() => dispatch(deletedata(items.id))}
>Delete</button>
      </div>
    </div>
  );
});



  return (
    <div className="insert-page">
      <div className="main-layout">
        <section className="insert-section">
          <div className="insert-container">
            <div className="insert-header">
              <h5>Insert New Book 📖</h5>
            </div>

            <form className="insert-form" onSubmit={handlesumbit}>
              <div className="form-group">
                <input
                  type="text"
                  id="title"
                  placeholder="Enter book title"
                  required
                  ref={title}
                />
              </div>

              <div className="form-group">
                <input
                  type="number"
                  id="price"
                  placeholder="Enter Price Book"
                  step="0.01"
                  min="0"
                  required
                                    ref={price}

                />
              </div>

              <div className="form-group">
                <textarea
                  id="description"
                  rows="5"
                  placeholder="Write Descreption Book Store"
                  required
                    ref={description}

                ></textarea>
              </div>

              <button type="submit" className="submit-btn">
                Add Book
              </button>
            </form>
          </div>
        </section>

        <section className="booklist-section">
          <div className="booklist-container">
            <h4 className="booklist-title">Book List 📚</h4>
            {
  isloading ? (
    <p>Loading...</p>
  ) : books.length === 0 ? (
    <p>No books found </p>
  ) : (
    <div className="booklist-content">
      {getdatafromserver}
    </div>
  )
}

            
          </div>
        </section>
      </div>
    </div>
  );
}

export default Insert;