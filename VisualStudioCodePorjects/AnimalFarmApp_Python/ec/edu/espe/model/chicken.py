from datetime import date
from ec.edu.espe.model.farm_animal import FarmAnimal
from ec.edu.espe.model.food import Food
from ec.edu.espe.model.location import Location


class Chicken(FarmAnimal):
    def __init__(self, is_molting: bool, laid_eggs: int, id: int, breed: str, born_on: date, gender: str, is_able_to_reproduce: bool, weight: float, location: Location):
        super().__init__(id, breed, born_on, gender, is_able_to_reproduce, weight, location)
        self.__is_molting = is_molting
        self.__laid_eggs = laid_eggs

    def feed(self, food: Food):
        print(f"Feeding chicken {self.id} with {food}")

    def lay_an_egg(self):
        self.__laid_eggs += 1

    @property
    def is_molting(self) -> bool:
        return self.__is_molting

    @is_molting.setter
    def is_molting(self, is_molting: bool):
        self.__is_molting = is_molting

    @property
    def laid_eggs(self) -> int:
        return self.__laid_eggs

    @laid_eggs.setter
    def laid_eggs(self, laid_eggs: int):
        self.__laid_eggs = laid_eggs

    def __str__(self) -> str:
        return f"Chicken{{{super().__str__()}, isMolting={self.__is_molting}, laidEggs={self.__laid_eggs}}}"