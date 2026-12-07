from abc import ABC, abstractmethod
from datetime import date
from ec.edu.espe.model.food import Food
from ec.edu.espe.model.location import Location


class FarmAnimal(ABC):
    def __init__(self, id: int, breed: str, born_on: date, gender: str, is_able_to_reproduce: bool, weight: float, location: Location):
        self.__id = id
        self.__breed = breed
        self.__born_on = born_on
        self.__gender = gender
        self.__is_able_to_reproduce = is_able_to_reproduce
        self.__weight = weight
        self.__location = location

    def get_age_in_months(self) -> int:
        today = date.today()
        return (today.year - self.__born_on.year) * 12 + (today.month - self.__born_on.month)

    @abstractmethod
    def feed(self, food: Food):
        pass

    def assign_location(self, location: Location):
        self.__location = location

    @property
    def id(self) -> int:
        return self.__id

    @id.setter
    def id(self, id: int):
        self.__id = id

    @property
    def breed(self) -> str:
        return self.__breed

    @breed.setter
    def breed(self, breed: str):
        self.__breed = breed

    @property
    def born_on(self) -> date:
        return self.__born_on

    @born_on.setter
    def born_on(self, born_on: date):
        self.__born_on = born_on

    @property
    def gender(self) -> str:
        return self.__gender

    @gender.setter
    def gender(self, gender: str):
        self.__gender = gender

    @property
    def is_able_to_reproduce(self) -> bool:
        return self.__is_able_to_reproduce

    @is_able_to_reproduce.setter
    def is_able_to_reproduce(self, is_able_to_reproduce: bool):
        self.__is_able_to_reproduce = is_able_to_reproduce

    @property
    def weight(self) -> float:
        return self.__weight

    @weight.setter
    def weight(self, weight: float):
        self.__weight = weight

    @property
    def location(self) -> Location:
        return self.__location

    @location.setter
    def location(self, location: Location):
        self.__location = location

    def __str__(self) -> str:
        return (
            f"FarmAnimal{{id={self.__id}, breed='{self.__breed}', bornOn={self.__born_on}, "
            f"gender='{self.__gender}', isAbleToReproduce={self.__is_able_to_reproduce}, "
            f"weight={self.__weight}, location={self.__location}}}"
        )