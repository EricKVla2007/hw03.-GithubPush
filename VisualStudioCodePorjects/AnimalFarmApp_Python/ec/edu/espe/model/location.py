class Location:
    def __init__(self, x_coordinate: int, y_coordinate: int):
        self.__x_coordinate = x_coordinate
        self.__y_coordinate = y_coordinate

    @property
    def x_coordinate(self) -> int:
        return self.__x_coordinate

    @x_coordinate.setter
    def x_coordinate(self, x_coordinate: int):
        self.__x_coordinate = x_coordinate

    @property
    def y_coordinate(self) -> int:
        return self.__y_coordinate

    @y_coordinate.setter
    def y_coordinate(self, y_coordinate: int):
        self.__y_coordinate = y_coordinate

    def __str__(self) -> str:
        return f"Location{{xCoordinate={self.__x_coordinate}, yCoordinate={self.__y_coordinate}}}"