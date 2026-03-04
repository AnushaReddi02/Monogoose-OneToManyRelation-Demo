# Mongoose One-to-Many Relationship Demo

This project demonstrates how to implement a **One-to-Many relationship** in **MongoDB using Mongoose** within a Node.js environment.

In this example, a **Customer** can have **multiple Orders**. Instead of embedding the orders inside the customer document, each order is stored in a separate collection and referenced using **ObjectId references**. This approach is useful when the number of related documents can grow over time.

## Concept

The project models the following relationship:

* **One Customer → Many Orders**

Each customer document stores an array of **Order ObjectIds**, which reference documents in the **Orders collection**.

This is a common pattern used in real-world applications such as:

* E-commerce systems
* Food delivery platforms
* Order management systems

## Tech Stack

* **Node.js** – JavaScript runtime environment
* **MongoDB** – NoSQL database
* **Mongoose** – ODM library for MongoDB

## Project Structure

```
project-folder
│
├── Models
│   └── customer.js
│
├── package.json
├── package-lock.json
└── README.md
```

## Schemas

### Order Schema

Defines the structure of an order document.

```javascript
const orderSchema = new Schema({
    item: String,
    price: Number
});
```

### Customer Schema

Each customer stores references to multiple orders using **ObjectId**.

```javascript
const customerSchema = new Schema({
    name: String,
    orders: [
        {
            type: Schema.Types.ObjectId,
            ref: "Order"
        }
    ]
});
```

## Example Flow

1. Orders are created and stored in the **Orders collection**.
2. A customer document is created.
3. The customer's **orders array stores ObjectIds referencing orders**.
4. The customer document is saved to the database.

Example customer document:

```json
{
  "name": "Pattttyyyy",
  "orders": [
    "64fa3b1c9b7c2c001a1c1f2a"
  ]
}
```

## How to Run the Project

1. Install dependencies

```
npm install
```

2. Make sure **MongoDB is running locally**

```
mongodb://127.0.0.1:27017
```

3. Run the script

```
node customer.js
```

## Learning Objective

This project helps understand:

* One-to-Many relationships in MongoDB
* Referencing documents using **ObjectId**
* Using **Mongoose models and schemas**
* Linking documents between collections

## Author

**Anusha Reddi**
