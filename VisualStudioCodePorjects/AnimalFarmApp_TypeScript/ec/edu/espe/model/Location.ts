export class Location {
    private _xCoordinate: number;
    private _yCoordinate: number;

    constructor(xCoordinate: number, yCoordinate: number) {
        this._xCoordinate = xCoordinate;
        this._yCoordinate = yCoordinate;
    }

    public get xCoordinate(): number {
        return this._xCoordinate;
    }

    public set xCoordinate(xCoordinate: number) {
        this._xCoordinate = xCoordinate;
    }

    public get yCoordinate(): number {
        return this._yCoordinate;
    }

    public set yCoordinate(yCoordinate: number) {
        this._yCoordinate = yCoordinate;
    }

    public toString(): string {
        return `Location{xCoordinate=${this._xCoordinate}, yCoordinate=${this._yCoordinate}}`;
    }
}