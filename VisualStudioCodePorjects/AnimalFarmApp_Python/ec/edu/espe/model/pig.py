from datetime import date
from ec.edu.espe.model.farm_animal import FarmAnimal
from ec.edu.espe.model.food import Food
from ec.edu.espe.model.location import Location


class Pig(FarmAnimal):
    def __init__(self, id: int, breed: str, born_on: date, gender: str, is_able_to_reproduce: bool, weight: float, location: Location):
        super().__init__(id, breed, born_on, gender, is_able_to_reproduce, weight, location)

    def feed(self, food: Food):
        print(f"Feeding pig {self.id} with {food}")

    def __str__(self) -> str:
        return f"Pig{{{super().__str__()}}}"