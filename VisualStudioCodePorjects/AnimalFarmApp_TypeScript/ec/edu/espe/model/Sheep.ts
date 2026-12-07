import { FarmAnimal } from "./FarmAnimal";
import { Food } from "./Food";
import { Location } from "./Location";

export class Sheep extends FarmAnimal {
    private _lastShearing: Date;

    constructor(
        lastShearing: Date,
        id: number,
        breed: string,
        bornOn: Date,
        gender: string,
        isAbleToReproduce: boolean,
        weight: number,
        location: Location
    ) {
        super(id, breed, bornOn, gender, isAbleToReproduce, weight, location);
        this._lastShearing = lastShearing;
    }

    public feed(food: Food): void {
        console.log(`Feeding sheep ${this.id} with ${food.toString()}`);
    }

    public shear(): void {
        this._lastShearing = new Date();
    }

    public get lastShearing(): Date {
        return this._lastShearing;
    }

    public set lastShearing(lastShearing: Date) {
        this._lastShearing = lastShearing;
    }

    public toString(): string {
        const formattedShearing = this._lastShearing.toISOString().split("T")[0];
        return `Sheep{${super.toString()}, lastShearing=${formattedShearing}}`;
    }
}