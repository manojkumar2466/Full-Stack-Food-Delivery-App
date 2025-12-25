package in.manoj.orderfoodonline.controller;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import in.manoj.orderfoodonline.io.FoodRequest;
import in.manoj.orderfoodonline.io.FoodResponse;
import in.manoj.orderfoodonline.service.FoodService;
import lombok.AllArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.util.List;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;



@RestController
@CrossOrigin("*")
@RequestMapping("/api/foods")
@AllArgsConstructor
public class FoodController {

    private FoodService foodService;

    
    
   
    @PostMapping
    public FoodResponse addFood(@RequestPart("food") String foodString, @RequestPart("file")MultipartFile file){
        ObjectMapper mapper = new ObjectMapper();
        FoodRequest request= null;
        try {
            request = mapper.readValue(foodString, FoodRequest.class);
        } catch (JsonProcessingException ex) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "invalid JSON format");
        }
        FoodResponse response= foodService.addFood(request, file);
        return response;
    }

    @GetMapping
    public List<FoodResponse> getAllFoods(){
        return foodService.getAllFoods();
    }

    @GetMapping("/{id}")
    public FoodResponse getFoodITem(@PathVariable String id){
        return foodService.getFoodItem(id);
    }
    

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteFoodItem(@PathVariable String id){

        foodService.deleteFoodItem(id);
    }

}
