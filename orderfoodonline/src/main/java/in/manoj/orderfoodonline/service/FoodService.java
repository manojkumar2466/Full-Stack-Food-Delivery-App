package in.manoj.orderfoodonline.service;

import in.manoj.orderfoodonline.entity.FoodEntity;
import in.manoj.orderfoodonline.io.FoodRequest;
import in.manoj.orderfoodonline.io.FoodResponse;

import java.util.List;

import org.springframework.web.multipart.MultipartFile;


public interface FoodService {

    public String uploadFile(MultipartFile file);

    FoodResponse addFood(FoodRequest foodRequest, MultipartFile file);

    List<FoodResponse> getAllFoods();

    FoodResponse getFoodItem(String id);

    boolean deleteFileFromS3(String fileName);

    void deleteFoodItem(String id);

}
