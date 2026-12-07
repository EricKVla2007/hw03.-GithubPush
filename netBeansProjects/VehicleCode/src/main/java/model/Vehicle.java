package model;

/**
 *
 * @author Erick Revelo, Code Crafters, @ESPE
 */
public class Vehicle {
    public class Vehicle {
    private String id;        // Atributo obligatorio
    private String brand;     // 1er atributo extra
    private String model;     // 2do atributo extra
    private double price;     // 3er atributo extra

    // Constructor
    public Vehicle(String id, String brand, String model, double price) {
        this.id = id;
        this.brand = brand;
        this.model = model;
        this.price = price;
    }

    // Getters y Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getBrand() { return brand; }
    public void setBrand(String brand) { this.brand = brand; }

    public String getModel() { return model; }
    public void setModel(String model) { this.model = model; }

    public double getPrice() { return price; }
    public void setPrice(double price) { this.price = price; }

    @Override
    public String toString() {
        return "Vehicle [ID: " + id + ", Brand: " + brand + ", Model: " + model + ", Price: $" + price + "]";
    }
}
}
}
