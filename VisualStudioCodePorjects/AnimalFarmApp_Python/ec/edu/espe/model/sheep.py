from datetime import date
from ec.edu.espe.model.farm_animal import FarmAnimal
from ec.edu.espe.model.food import Food
from ec.edu.espe.model.location import Location


class Sheep(FarmAnimal):
    def __init__(self, last_shearing: date, id: int, breed: str, born_on: date, gender: str, is_able_to_reproduce: bool, weight: float, location: Location):
        super().__init__(id, breed, born_on, gender, is_able_to_reproduce, weight, location)
        self.__last_shearing = last_shearing

    def feed(self, food: Food):
        print(f"Feeding sheep {self.id} with {food}")

    def shear(self):
        self.__last_shearing = date.today()

    @property
    def last_shearing(self) -> date:
        return self.__last_shearing

    @last_shearing.setter
    def last_shearing(self, last_shearing: date):
        self.__last_shearing = last_shearing

    def __str__(self) -> str:
        return f"Sheep{{{super().__str__()}, lastShearing={self.__last_shearing}}}"