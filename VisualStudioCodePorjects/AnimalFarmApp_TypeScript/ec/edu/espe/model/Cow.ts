import { FarmAnimal } from "./FarmAnimal";
import { Food } from "./Food";
import { Location } from "./Location";

export class Cow extends FarmAnimal {
    private _isProducingMilk: boolean;
    private _litersADay: number;

    constructor(
        isProducingMilk: boolean,
        litersADay: number,
        id: number,
        breed: string,
        bornOn: Date,
        gender: string,
        isAbleToReproduce: boolean,
        weight: number,
        location: Location
    ) {
        super(id, breed, bornOn, gender, isAbleToReproduce, weight, location);
        this._isProducingMilk = isProducingMilk;
        this._litersADay = litersADay;
    }

    public feed(food: Food): void {
        console.log(`Feeding cow ${this.id} with ${food.toString()}`);
    }

    public milk(): number {
        if (this._isProducingMilk) {
            return this._litersADay;
        }
        return 0;
    }

    public get isProducingMilk(): boolean {
        return this._isProducingMilk;
    }

    public set isProducingMilk(isProducingMilk: boolean) {
        this._isProducingMilk = isProducingMilk;
    }

    public get litersADay(): number {
        return this._litersADay;
    }

    public set litersADay(litersADay: number) {
        this._litersADay = litersADay;
    }

    public toString(): string {
        return `Cow{${super.toString()}, isProducingMilk=${this._isProducingMilk}, litersADay=${this._litersADay}}`;
    }
}