//ONE - MANY RELATIONSHIP in Mongoose

const mongoose = require("mongoose");

const Schema = mongoose.Schema;

main()
    .then(() => console.log("Conection Successful!!!"))
    .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/OneToManyRelationDemo');
}

//Order Schema
const orderSchema = new Schema({
    item : String,
    price : Number
});

//Customer Schema
const customerSchema = new Schema({
    name : String,
    orders : [
        {
            type : Schema.Types.ObjectId, //Specifies that we r using OBJECTID (type of id)
            ref : "Order" //Model we r referring to
        }
    ]
});

//Model
const Order = mongoose.model("Order",orderSchema);
const Customer = mongoose.model("Customer",customerSchema);

const addCustomer = async () => {
    let c1 = new Customer(
        {
            name : "Pattttyyyy",
        }
    );

    let order1 = await Order.findOne({item : "Biryani" });

    c1.orders.push(order1);

    let result = await c1.save();

    console.log(result);
}

addCustomer();
/*
const addOrders = async () => {
   let result =  await Order.insertMany([
        {item : "Samosa",price: 50},
        {item : "Biryani",price: 350},
        {item : "Ice-Cream",price:200}
    ]);
    console.log(result);
}*/

//addOrders();