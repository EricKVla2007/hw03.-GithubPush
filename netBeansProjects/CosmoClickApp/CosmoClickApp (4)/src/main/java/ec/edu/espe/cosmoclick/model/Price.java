/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package ec.edu.espe.cosmoclick.model;

/**
 *
 * @author Martin Onate <Team 6, espe>
 */
public class Price {
    
    
    // ===== Atributos =====
    private double discount;
    private double finalPrice;

    // ===== Constructores =====
    public Price() {
    }

    public Price(double discount, double finalPrice) {
        this.discount = discount;
        this.finalPrice = finalPrice;
    }

    // ===== Getters y Setters =====
    public double getDiscount() {
        return discount;
    }

    public void setDiscount(double discount) {
        this.discount = discount;
    }

    public double getFinalPrice() {
        return finalPrice;
    }

    public void setFinalPrice(double finalPrice) {
        this.finalPrice = finalPrice;
    }

    // ===== Metodos =====

    public double calculateFinalPrice() {
        return finalPrice;
    }

    // discount se interpreta como porcentaje (ej: 10 = 10%)
    public void applyDiscount(double discount) {
        this.discount = discount;
        this.finalPrice = finalPrice - (finalPrice * discount / 100);
    }

    public void updatePrice(float newPrice) {
        this.finalPrice = newPrice;
        this.discount = 0;
    }

    
}
