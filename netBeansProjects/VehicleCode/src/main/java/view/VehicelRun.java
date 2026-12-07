package model;

/**
 *
 * @author Erick Revelo, Code Crafters, @ESPE
 */
public class Vehicle {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        VehicleManager manager = new VehicleManager("vehicles.json");
        
        int option = 0;
        do {
            System.out.println("\n==============================");
            System.out.println("     GESTION DE VEHICULOS     ");
            System.out.println("==============================");
            System.out.println("1. Agregar Vehiculo (Memoria)");
            System.out.println("2. Guardar a Archivo JSON");
            System.out.println("3. Cargar y Leer desde JSON");
            System.out.println("4. Salir");
            System.out.print("Seleccione una opcion: ");
            
            if (scanner.hasNextInt()) {
                option = scanner.nextInt();
                scanner.nextLine(); // Limpiar el buffer de entrada
                
                switch (option) {
                    case 1:
                        System.out.print("Ingrese ID (Obligatorio): ");
                        String id = scanner.nextLine();
                        System.out.print("Ingrese Marca (Brand): ");
                        String brand = scanner.nextLine();
                        System.out.print("Ingrese Modelo (Model): ");
                        String model = scanner.nextLine();
                        System.out.print("Ingrese Precio (Price): ");
                        double price = scanner.nextDouble();
                        scanner.nextLine(); // Limpiar el buffer
                        
                        Vehicle v = new Vehicle(id, brand, model, price);
                        manager.addVehicle(v);
                        System.out.println(">> Vehiculo agregado exitosamente al ArrayList.");
                        break;
                        
                    case 2:
                        manager.saveToJson();
                        break;
                        
                    case 3:
                        manager.loadFromJson();
                        System.out.println("\n--- LISTA DE VEHICULOS CARGADOS ---");
                        if (manager.getVehicles().isEmpty()) {
                            System.out.println("No hay vehiculos registrados.");
                        } else {
                            for (Vehicle veh : manager.getVehicles()) {
                                System.out.println(veh);
                            }
                        }
                        break;
                        
                    case 4:
                        System.out.println("Saliendo del programa...");
                        break;
                        
                    default:
                        System.out.println("Opcion no valida. Intente de nuevo.");
                }
            } else {
                System.out.println("Por favor, ingrese un numero valido.");
                scanner.next(); // Limpiar entrada incorrecta
                option = 0;
            }
        } while (option != 4);
        
        scanner.close();
    }
}
