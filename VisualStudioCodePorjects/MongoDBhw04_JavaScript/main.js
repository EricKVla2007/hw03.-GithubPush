const { MongoClient } = require("mongodb");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const ask = (question) =>
  new Promise((resolve) =>
    rl.question(question, (answer) => resolve(answer.trim()))
  );

async function main() {
  const host = await ask("Enter your Atlas cluster host: ");
  const username = await ask("Enter your MongoDB username: ");
  const password = await ask("Enter your MongoDB password: ");
  rl.close();

  const uri = `mongodb+srv://${encodeURIComponent(username)}:${encodeURIComponent(password)}@${host}/?retryWrites=true&w=majority`;
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 10000 });

  try {
    await client.connect();
    await client.db("admin").command({ ping: 1 });
    console.log("\nConnected to MongoDB successfully!");

    const database = client.db("OOPStore");
    const collection = database.collection("Customers");

    // CREAR un objeto nuevo (upsert: true evita duplicados)
    const newCustomer = { id: 6, nombre: "Lucia", MoneySpent: 320.5 };
    await collection.updateOne(
      { id: newCustomer.id },
      { $set: newCustomer },
      { upsert: true }
    );
    console.log("Customer saved successfully!");

    // LEER 3 objetos de la colección (ocultando _id)
    console.log("\nCustomer list:");
    const customers = await collection
      .find({}, { projection: { _id: 0 } })
      .limit(3)
      .toArray();

    console.log(customers);
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await client.close();
  }
}

main();