package in.manoj.orderfoodonline.io;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
//this is a resuqest class to store food details
public class FoodRequest {

    private String name;
    private String description;
    private String category;
    private double price;
    
}
