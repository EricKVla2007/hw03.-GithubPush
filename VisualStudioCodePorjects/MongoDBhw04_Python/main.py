from getpass import getpass
from pymongo import MongoClient

host = input("Enter your Atlas cluster host: ").strip()
username = input("Enter your MongoDB username: ").strip()
password = getpass("Enter your MongoDB password: ")

client = MongoClient(
    f"mongodb+srv://{host}/",
    username=username,
    password=password,
    serverSelectionTimeoutMS=10000,
)

try:
  client.admin.command("ping")
  print("\nConnected to MongoDB successfully!")

  database = client["OOPStore"]
  collection = database["Customers"]

  new_customer = {"id": 5, "nombre": "Carlos", "MoneySpent": 450.75}
  collection.update_one(
      {"id": new_customer["id"]}, {"$set": new_customer}, upsert=True
  )
  print("Customer saved successfully!")

  print("\nCustomer list:")
  for customer in collection.find({}, {"_id": 0}).limit(3):
    print(customer)

except Exception as error:
  print("Error:", error)

finally:
  client.close()