import { FarmAnimal } from "./FarmAnimal";
import { Food } from "./Food";
import { Location } from "./Location";

export class Pig extends FarmAnimal {
    constructor(
        id: number,
        breed: string,
        bornOn: Date,
        gender: string,
        isAbleToReproduce: boolean,
        weight: number,
        location: Location
    ) {
        super(id, breed, bornOn, gender, isAbleToReproduce, weight, location);
    }

    public feed(food: Food): void {
        console.log(`Feeding pig ${this.id} with ${food.toString()}`);
    }

    public toString(): string {
        return `Pig{${super.toString()}}`;
    }
}