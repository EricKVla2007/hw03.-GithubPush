import { Food } from "./Food";
import { Location } from "./Location";

export abstract class FarmAnimal {
    private _id: number;
    private _breed: string;
    private _bornOn: Date;
    private _gender: string;
    private _isAbleToReproduce: boolean;
    private _weight: number;
    private _location: Location;

    constructor(
        id: number,
        breed: string,
        bornOn: Date,
        gender: string,
        isAbleToReproduce: boolean,
        weight: number,
        location: Location
    ) {
        this._id = id;
        this._breed = breed;
        this._bornOn = bornOn;
        this._gender = gender;
        this._isAbleToReproduce = isAbleToReproduce;
        this._weight = weight;
        this._location = location;
    }

    public getAgeInMonths(): number {
        const today = new Date();
        return (
            (today.getFullYear() - this._bornOn.getFullYear()) * 12 +
            (today.getMonth() - this._bornOn.getMonth())
        );
    }

    public abstract feed(food: Food): void;

    public assignLocation(location: Location): void {
        this._location = location;
    }

    public get id(): number {
        return this._id;
    }

    public set id(id: number) {
        this._id = id;
    }

    public get breed(): string {
        return this._breed;
    }

    public set breed(breed: string) {
        this._breed = breed;
    }

    public get bornOn(): Date {
        return this._bornOn;
    }

    public set bornOn(bornOn: Date) {
        this._bornOn = bornOn;
    }

    public get gender(): string {
        return this._gender;
    }

    public set gender(gender: string) {
        this._gender = gender;
    }

    public get isAbleToReproduce(): boolean {
        return this._isAbleToReproduce;
    }

    public set isAbleToReproduce(isAbleToReproduce: boolean) {
        this._isAbleToReproduce = isAbleToReproduce;
    }

    public get weight(): number {
        return this._weight;
    }

    public set weight(weight: number) {
        this._weight = weight;
    }

    public get location(): Location {
        return this._location;
    }

    public set location(location: Location) {
        this._location = location;
    }

    public toString(): string {
        const formattedDate = this._bornOn.toISOString().split("T")[0];
        return (
            `FarmAnimal{id=${this._id}, breed='${this._breed}', bornOn=${formattedDate}, ` +
            `gender='${this._gender}', isAbleToReproduce=${this._isAbleToReproduce}, ` +
            `weight=${this._weight}, location=${this._location.toString()}}`
        );
    }
}