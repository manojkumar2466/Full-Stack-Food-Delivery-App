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

export const getFoodList= async()=>{

    try{

        const response= await axios.get(API_URL);

        return response.data;
    }
    catch(err){

        console.log("Error while fetching food list in api service", err);
        throw new Error("Error while fetching food list in api service");
    }
}

export const deleteFood= async(foodId)=>{

    try{    
        const response= await axios.delete(`${API_URL}/${foodId}`);
        return response.status===204;
    }
    catch(err){

        throw new Error("Error while deleting food in api service");
    }
}