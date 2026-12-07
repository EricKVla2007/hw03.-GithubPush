from datetime import date
from ec.edu.espe.model.location import Location
from ec.edu.espe.model.food import Food
from ec.edu.espe.model.chicken import Chicken
from ec.edu.espe.model.cow import Cow
from ec.edu.espe.model.pig import Pig
from ec.edu.espe.model.sheep import Sheep


def main():
    location = Location(10, 20)
    born_on = date(2024, 5, 15)
    food = Food("balanced feed")

    chicken = Chicken(False, 2, 1, "Rhode Island", born_on, "Female", True, 2.5, location)
    cow = Cow(True, 18.5, 2, "Holstein", born_on, "Female", True, 450.0, location)
    pig = Pig(3, "Landrace", born_on, "Male", False, 120.0, location)
    sheep = Sheep(date(2026, 1, 10), 4, "Merino", born_on, "Female", True, 65.0, location)

    print(chicken)
    chicken.feed(food)
    chicken.lay_an_egg()
    print(f"Chicken eggs: {chicken.laid_eggs}\n")

    print(cow)
    cow.feed(food)
    print(f"Milk produced: {cow.milk()} liters\n")

    print(pig)
    pig.feed(food)
    print(f"Pig age in months: {pig.get_age_in_months()}\n")

    print(sheep)
    sheep.feed(food)
    sheep.shear()
    print(f"New shearing date: {sheep.last_shearing}")


if __name__ == "__main__":
    main()