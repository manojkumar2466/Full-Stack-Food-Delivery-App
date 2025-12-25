import axios from "axios";

const API_URL="http://localhost:8080/api/foods";

export const addFood= async(foodFormData, foodImage)=>{

    const foodData= new FormData();

    foodData.append('food', JSON.stringify(foodFormData));
    foodData.append('file', foodImage);

    try{

        await axios.post(API_URL, foodData,{headers: {"content-type": "multipart/form-data"}});
    }
    catch(err){

        throw new Error("Error while adding food inisde api service");
    }
}