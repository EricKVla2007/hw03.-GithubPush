
package ec.edu.espe.cosmoclick.model;

/**
 *
 * @author Martin Onate <Team 6, espe>
 */
public class Location {
    
    // ===== Atributos =====
    private String address;
    private String reference;

    // ===== Constructores =====
    public Location(String av_Rio_Zamora_y_Acceso_5) {
    }

    public Location(String address, String reference) {
        this.address = address;
        this.reference = reference;
    }

    // ===== Getters y Setters =====
    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getReference() {
        return reference;
    }

    public void setReference(String reference) {
        this.reference = reference;
    }

    // ===== Metodos =====

    public String getLocation() {
        return address + " (" + reference + ")";
    }

    
}
