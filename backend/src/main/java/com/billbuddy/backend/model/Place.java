package com.billbuddy.backend.model;


public class Place {

    private String name;
    private int minPrice;
    private int maxPrice;
    private double rating;
    private String type;

    // Constructor
    public Place(String name, int minPrice, int maxPrice, double rating, String type) {
        this.name = name;
        this.minPrice = minPrice;
        this.maxPrice = maxPrice;
        this.rating = rating;
        this.type = type;
    }

    // Getters
    public String getName() { return name; }
    public int getMinPrice() { return minPrice; }
    public int getMaxPrice() { return maxPrice; }
    public double getRating() { return rating; }
    public String getType() { return type; }

    // Setters
    public void setName(String name) { this.name = name; }
    public void setMinPrice(int minPrice) { this.minPrice = minPrice; }
    public void setMaxPrice(int maxPrice) { this.maxPrice = maxPrice; }
    public void setRating(double rating) { this.rating = rating; }
    public void setType(String type) { this.type = type; }
}