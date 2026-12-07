import { Location } from "../model/Location";
import { Food } from "../model/Food";
import { Chicken } from "../model/Chicken";
import { Cow } from "../model/Cow";
import { Pig } from "../model/Pig";
import { Sheep } from "../model/Sheep";

function main(): void {
    const location = new Location(10, 20);
    const bornOn = new Date(2024, 4, 15);
    const food = new Food("balanced feed");

    const chicken = new Chicken(false, 2, 1, "Rhode Island", bornOn, "Female", true, 2.5, location);
    const cow = new Cow(true, 18.5, 2, "Holstein", bornOn, "Female", true, 450.0, location);
    const pig = new Pig(3, "Landrace", bornOn, "Male", false, 120.0, location);
    const sheep = new Sheep(new Date(2026, 0, 10), 4, "Merino", bornOn, "Female", true, 65.0, location);

    console.log(chicken.toString());
    chicken.feed(food);
    chicken.layAnEgg();
    console.log(`Chicken eggs: ${chicken.laidEggs}\n`);

    console.log(cow.toString());
    cow.feed(food);
    console.log(`Milk produced: ${cow.milk()} liters\n`);

    console.log(pig.toString());
    pig.feed(food);
    console.log(`Pig age in months: ${pig.getAgeInMonths()}\n`);

    console.log(sheep.toString());
    sheep.feed(food);
    sheep.shear();
    console.log(`New shearing date: ${sheep.lastShearing.toISOString().split("T")[0]}`);
}

main();