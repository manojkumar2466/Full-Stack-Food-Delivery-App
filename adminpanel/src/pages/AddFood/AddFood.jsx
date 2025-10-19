import React, { useEffect } from 'react'
import { assets } from '../../assets/Assets';
import { useState } from 'react';

const AddFood = () => {
  const [image, setImage]= useState(false);

  const [data, setData]= useState({
    name:'',
    description:'',
    category:''
  });

  useEffect(()=>{
    console.log(data);
  },[data])

  const onChangeHandler=(e)=>{
    const name= e.target.name;
    const value= e.target.value;
    setData(data=>({...data, [name]:value}));
  }
  return (
    <div className=" m-4">
  <div className="row ">
    <div className="card col-md-4">
      <div className="card-body">
        <h2 className="mb-4">Add Food</h2>
        <form>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">Food Name</label>
            <input type="text" className="form-control" id="name" required name='name' onChange={onChangeHandler} value={data.name}/>
          </div>
          <div className="mb-3">
            <label htmlFor="image" className="form-label">Choose a food image<br/><img src={image? URL.createObjectURL(image):assets.upload} alt="" width={100}/></label>
            <input type="file" className="form-control" id="image" required hidden onChange={(e)=>setImage(e.target.files[0])}/>
          </div>
           <div className="mb-3">
            <label htmlFor="description" className="form-label">Description</label>
            <textarea className="form-control" id="message" rows="5" required name='description' onChange={onChangeHandler} value={data.description}></textarea>
          </div>
           
          <div className="mb-3">
            <label htmlFor="category" className="form-label">Category</label>
            <select name="category" id="category" className="form-control" onChange={onChangeHandler} value={data.category}> 
              <option value="Biryani">Biryani</option>
              <option value="Cake">Cake</option>
              <option value="Burger">Burger</option>
              <option value="Pizza">Pizza</option>
              <option value="Rolls">Rolls</option>
              <option value="Salad">Salad</option>
              <option value="Ice Cream">Ice Cream</option>
            </select>
          </div>    
          <div className="mb-3">
            <label htmlfor="price" className="form-label">Price</label>
            <input type="number" className="form-control" id="price" name="price" onChange={onChangeHandler} value={data.price}/>            
          </div> 
         
          <button type="submit" className="btn btn-primary">Save</button>
        </form>
      </div>
    </div>
  </div>
</div>
  )
}

export default AddFood
