from datetime import date
from ec.edu.espe.model.farm_animal import FarmAnimal
from ec.edu.espe.model.food import Food
from ec.edu.espe.model.location import Location


class Cow(FarmAnimal):
    def __init__(self, is_producing_milk: bool, liters_a_day: float, id: int, breed: str, born_on: date, gender: str, is_able_to_reproduce: bool, weight: float, location: Location):
        super().__init__(id, breed, born_on, gender, is_able_to_reproduce, weight, location)
        self.__is_producing_milk = is_producing_milk
        self.__liters_a_day = liters_a_day

    def feed(self, food: Food):
        print(f"Feeding cow {self.id} with {food}")

    def milk(self) -> float:
        if self.__is_producing_milk:
            return self.__liters_a_day
        return 0.0

    @property
    def is_producing_milk(self) -> bool:
        return self.__is_producing_milk

    @is_producing_milk.setter
    def is_producing_milk(self, is_producing_milk: bool):
        self.__is_producing_milk = is_producing_milk

    @property
    def liters_a_day(self) -> float:
        return self.__liters_a_day

    @liters_a_day.setter
    def liters_a_day(self, liters_a_day: float):
        self.__liters_a_day = liters_a_day

    def __str__(self) -> str:
        return f"Cow{{{super().__str__()}, isProducingMilk={self.__is_producing_milk}, litersADay={self.__liters_a_day}}}"