export class Food {
    private _description: string;

    constructor(description: string) {
        this._description = description;
    }

    public get description(): string {
        return this._description;
    }

    public set description(description: string) {
        this._description = description;
    }

    public toString(): string {
        return `Food{description='${this._description}'}`;
    }
}