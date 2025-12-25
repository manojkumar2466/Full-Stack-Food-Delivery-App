import axios from 'axios';
import React, { use, useEffect } from 'react'
import { useState } from 'react';
import { toast } from 'react-toastify';
import { getFoodList } from '../Services/FoodService';
import { deleteFood } from '../Services/FoodService';

const ListFood = () => {
  const [listFood, setListFood]= useState([]);

    const fetchFood= async()=>{

    try{

        const foodList= await getFoodList();
        setListFood(foodList);
    }
      catch(err){ 
        toast.error("Error while fetching food list");  
    }
  }


  const removeFood= async(foodId)=>{

    try{

        const response= await  deleteFood(foodId);

        if(response){
          toast.success("Food deleted successfully");
          await fetchFood();
        }

    }
    catch(err){
        toast.error("Error while deleting food");
    }
  }
  useEffect(()=>{

    fetchFood();
  },[])

    
  return (
   <div className="py-5 row justiofy-content-center">

    <div className="col 11 card">

        <table>
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>cate</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
             {
              
              listFood.map((food, index)=>{

                return (

                  <tr key={index}>
                    <td>
                      <img src={food.imageURL} alt="food image" width={75} height={75}/>                       
                    </td>
                    
                    <td>
                      {food.name}
                    </td>

                    <td>
                      {food.category}
                    </td>   
                    <td>
                      {food.price}
                    </td>
                    <td>
                      <button className='btn btn-danger btn-sm' onClick={()=>removeFood(food.id)}>Delete</button>
                    </td>
                  </tr>
                )
              })
             }
          </tbody>
        </table>

    </div>
   </div>
  )
}

export default ListFood
