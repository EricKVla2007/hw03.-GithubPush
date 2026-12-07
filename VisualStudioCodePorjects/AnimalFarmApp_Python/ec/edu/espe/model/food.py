class Food:
    def __init__(self, description: str):
        self.__description = description

    @property
    def description(self) -> str:
        return self.__description

    @description.setter
    def description(self, description: str):
        self.__description = description

    def __str__(self) -> str:
        return f"Food{{description='{self.__description}'}}"