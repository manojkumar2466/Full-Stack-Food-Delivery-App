package in.manoj.orderfoodonline.service;

import in.manoj.orderfoodonline.entity.FoodEntity;
import in.manoj.orderfoodonline.io.FoodRequest;
import in.manoj.orderfoodonline.io.FoodResponse;
import in.manoj.orderfoodonline.repository.FoodRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.DeleteObjectRequest;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;
import software.amazon.awssdk.services.s3.model.PutObjectResponse;

import java.io.IOException;
import java.util.List;
import java.util.UUID;

@Service
public class FoodServiceImpl implements FoodService{
    
    @Autowired
    private  S3Client s3Client;

    @Autowired
     private  FoodRepository foodRepository;

    @Value("${aws.s3.bucketname}")
    private String bucketName;

   

    @Override
    public String uploadFile(MultipartFile file) {

        String fileNameExtension=file.getOriginalFilename().substring(file.getOriginalFilename().lastIndexOf(".")+1);
        String key= UUID.randomUUID().toString()+"."+fileNameExtension;

        try{
            PutObjectRequest putObjectRequest= PutObjectRequest.builder().bucket("springboot-onlinefood-project-bucket").
                    key(key).
                    acl("public-read")
                    .contentType(file.getContentType())
                    .build();
            PutObjectResponse response= s3Client.putObject(putObjectRequest, RequestBody.fromBytes(file.getBytes()));

            if(response.sdkHttpResponse().isSuccessful()){
                return "https://"+bucketName+".s3.amazonaws.com/"+key;
            }
            else{
                throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR,"File Upload Failed ");
            }
        }catch (IOException ex){
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "An error occured while loading the file", ex);
        }

    }

    @Override
    public FoodResponse addFood(FoodRequest foodRequest, MultipartFile file) {

        FoodEntity newFoodEntity= convertToEntity(foodRequest);
        String imageURL= uploadFile(file);
        newFoodEntity.setImageURL(imageURL);
        newFoodEntity= foodRepository.save(newFoodEntity);
        return convertToResponse(newFoodEntity);

    }

    private FoodEntity convertToEntity(FoodRequest foodRequest){

        return FoodEntity.builder()
                .name(foodRequest.getName())
                .description(foodRequest.getDescription())
                .category(foodRequest.getCategory())
                .price(foodRequest.getPrice())
                .build();

    }

    private FoodResponse convertToResponse(FoodEntity foodEntity){

        return FoodResponse.builder()
                .id(foodEntity.getId())
                .name(foodEntity.getName())
                .description(foodEntity.getDescription())
                .category(foodEntity.getCategory())
                .price(foodEntity.getPrice())
                .imageURL(foodEntity.getImageURL())
                .build();
    }

    @Override
    public List<FoodResponse> getAllFoods() {
        List<FoodEntity> foodEntities = foodRepository.findAll();

        return foodEntities.stream()
                .map(this::convertToResponse)
                .toList();
    }

    @Override
    public FoodResponse getFoodItem(String id) {

        FoodEntity foodEntity= foodRepository.findById(id).orElseThrow(
            ()-> new RuntimeException("food item not found with id:"+id));
            return convertToResponse(foodEntity);
    }

    @Override
    public boolean deleteFileFRomS3(String fileName) {

        DeleteObjectRequest deleteObjectRequest= DeleteObjectRequest.builder()
                                               .bucket(bucketName)
                                               .key(fileName)
                                               .build();

        s3Client.deleteObject(deleteObjectRequest);
        return true;
      
    }

    @Override
    public void deleteFoodItem(String id) {
        
        FoodResponse foodResponse= getFoodItem(id);
        String imageUrl= foodResponse.getImageURL();
        String filename= imageUrl.substring(imageUrl.lastIndexOf("/")+1);

        if(deleteFileFRomS3(filename)){
            foodRepository.deleteById(foodResponse.getId());
        }

    }
}
