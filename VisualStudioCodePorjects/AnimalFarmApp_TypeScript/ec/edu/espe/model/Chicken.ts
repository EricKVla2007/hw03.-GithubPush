import { FarmAnimal } from "./FarmAnimal";
import { Food } from "./Food";
import { Location } from "./Location";

export class Chicken extends FarmAnimal {
    private _isMolting: boolean;
    private _laidEggs: number;

    constructor(
        isMolting: boolean,
        laidEggs: number,
        id: number,
        breed: string,
        bornOn: Date,
        gender: string,
        isAbleToReproduce: boolean,
        weight: number,
        location: Location
    ) {
        super(id, breed, bornOn, gender, isAbleToReproduce, weight, location);
        this._isMolting = isMolting;
        this._laidEggs = laidEggs;
    }

    public feed(food: Food): void {
        console.log(`Feeding chicken ${this.id} with ${food.toString()}`);
    }

    public layAnEgg(): void {
        this._laidEggs++;
    }

    public get isMolting(): boolean {
        return this._isMolting;
    }

    public set isMolting(isMolting: boolean) {
        this._isMolting = isMolting;
    }

    public get laidEggs(): number {
        return this._laidEggs;
    }

    public set laidEggs(laidEggs: number) {
        this._laidEggs = laidEggs;
    }

    public toString(): string {
        return `Chicken{${super.toString()}, isMolting=${this._isMolting}, laidEggs=${this._laidEggs}}`;
    }
}