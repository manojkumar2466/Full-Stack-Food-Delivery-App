import React from 'react'
import { assets } from '../../assets/Assets';

const AddFood = () => {
  return (
    <div className="container mt-4">
  <div className="row ">
    <div className="card col-md-4">
      <div className="card-body">
        <h2 className="mb-4">Add Food</h2>
        <form>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">Food Name</label>
            <input type="text" className="form-control" id="name" required name='name'/>
          </div>
          <div className="mb-3">
            <label htmlFor="image" className="form-label">Choose a food image<br/><img src={assets.upload} alt="" width={50}/></label>
            <input type="file" className="form-control" id="image" required hidden/>
          </div>
           <div className="mb-3">
            <label htmlFor="description" className="form-label">Description</label>
            <textarea className="form-control" id="message" rows="5" required name=''></textarea>
          </div>
           
          <div className="mb-3">
            <label htmlFor="category" className="form-label">Category</label>
            <select name="category" id="category" className="form-control"> 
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
            <input type="number" className="form-control" id="price" name="price"/>            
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
