
// ============================================
// ADVANCED E-COMMERCE MANAGEMENT SYSTEM
// Complete MongoDB Practice Project
// ============================================

use("ECommerceDB");

// 1. CREATE COLLECTIONS
db.createCollection("users");
db.createCollection("products");
db.createCollection("orders");
db.createCollection("payments");
db.createCollection("reviews");
db.createCollection("categories");

// 2. INSERT USERS
db.users.insertMany([
  {
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    age: 24,
    city: "Ludhiana",
    role: "customer",
    wallet: 5000,
    createdAt: new Date()
  },
  {
    name: "Aman Verma",
    email: "aman@gmail.com",
    age: 28,
    city: "Delhi",
    role: "customer",
    wallet: 8000,
    createdAt: new Date()
  },
  {
    name: "Priya Singh",
    email: "priya@gmail.com",
    age: 22,
    city: "Chandigarh",
    role: "customer",
    wallet: 10000,
    createdAt: new Date()
  },
  {
    name: "Admin User",
    email: "admin@gmail.com",
    age: 30,
    city: "Chandigarh",
    role: "admin",
    wallet: 15000,
    createdAt: new Date()
  }
]);

// 3. INSERT PRODUCTS
db.products.insertMany([
  {
    name: "Laptop",
    category: "Electronics",
    price: 65000,
    stock: 20,
    rating: 4.5,
    tags: ["computer", "technology"]
  },
  {
    name: "Smartphone",
    category: "Electronics",
    price: 25000,
    stock: 50,
    rating: 4.2,
    tags: ["mobile", "technology"]
  },
  {
    name: "Headphones",
    category: "Accessories",
    price: 2000,
    stock: 100,
    rating: 4.0,
    tags: ["audio", "music"]
  },
  {
    name: "Smart Watch",
    category: "Electronics",
    price: 5000,
    stock: 30,
    rating: 4.7,
    tags: ["watch", "technology"]
  }
]);

// 4. INSERT ORDERS
const users = db.users.find({ role: "customer" }).toArray();
const products = db.products.find().toArray();

db.orders.insertMany([
  {
    userId: users[0]._id,
    productId: products[0]._id,
    quantity: 1,
    totalAmount: 65000,
    status: "delivered",
    createdAt: new Date()
  },
  {
    userId: users[1]._id,
    productId: products[1]._id,
    quantity: 2,
    totalAmount: 50000,
    status: "confirmed",
    createdAt: new Date()
  },
  {
    userId: users[2]._id,
    productId: products[2]._id,
    quantity: 3,
    totalAmount: 6000,
    status: "delivered",
    createdAt: new Date()
  }
]);

// 5. INSERT PAYMENTS
const orders = db.orders.find().toArray();

db.payments.insertMany(
  orders.map(order => ({
    orderId: order._id,
    amount: order.totalAmount,
    method: "UPI",
    status: "success",
    createdAt: new Date()
  }))
);

// 6. INSERT REVIEWS
db.reviews.insertMany([
  {
    userId: users[0]._id,
    productId: products[0]._id,
    rating: 5,
    comment: "Excellent laptop!"
  },
  {
    userId: users[1]._id,
    productId: products[1]._id,
    rating: 4,
    comment: "Good smartphone"
  }
]);

// 7. INSERT CATEGORIES
db.categories.insertMany([
  { name: "Electronics", description: "Electronic devices" },
  { name: "Accessories", description: "Computer accessories" }
]);

// 8. CRUD OPERATIONS

db.products.insertOne({
  name: "Keyboard",
  price: 1500,
  stock: 40,
  category: "Accessories"
});

db.products.find();

db.products.find({
  price: { $gt: 5000 }
});

db.products.updateOne(
  { name: "Laptop" },
  { $set: { featured: true }, $inc: { stock: 5 } }
);

db.products.updateMany(
  { category: "Electronics" },
  { $set: { available: true } }
);

db.products.deleteOne({ name: "Keyboard" });

// 9. ADVANCED QUERIES

db.products.find({
  $and: [
    { price: { $gt: 1000 } },
    { stock: { $gt: 10 } }
  ]
});

db.products.find({
  $or: [
    { price: { $lt: 5000 } },
    { rating: { $gte: 4.5 } }
  ]
});

db.products.find({
  category: {
    $in: ["Electronics", "Accessories"]
  }
});

db.products.find({
  name: { $regex: "lap", $options: "i" }
});

db.products.find().sort({ price: -1 }).limit(5);

db.products.find().skip(1).limit(2);

// 10. ARRAY OPERATIONS

db.products.updateOne(
  { name: "Laptop" },
  { $push: { tags: "gaming" } }
);

db.products.updateOne(
  { name: "Laptop" },
  {
    $addToSet: {
      tags: { $each: ["premium", "business"] }
    }
  }
);

db.products.updateOne(
  { name: "Laptop" },
  { $pull: { tags: "gaming" } }
);

db.products.find({ tags: "technology" });

// 11. AGGREGATION PIPELINE

db.products.aggregate([
  { $match: { stock: { $gt: 0 } } },
  {
    $group: {
      _id: "$category",
      totalProducts: { $sum: 1 },
      averagePrice: { $avg: "$price" },
      maximumPrice: { $max: "$price" },
      minimumPrice: { $min: "$price" },
      totalStock: { $sum: "$stock" }
    }
  },
  { $sort: { averagePrice: -1 } },
  {
    $project: {
      _id: 0,
      category: "$_id",
      totalProducts: 1,
      averagePrice: 1,
      maximumPrice: 1,
      minimumPrice: 1,
      totalStock: 1
    }
  }
]);

// 12. LOOKUP - JOIN USERS AND ORDERS

db.orders.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "userId",
      foreignField: "_id",
      as: "customer"
    }
  },
  { $unwind: "$customer" },
  {
    $project: {
      orderId: "$_id",
      totalAmount: 1,
      status: 1,
      customerName: "$customer.name",
      customerEmail: "$customer.email"
    }
  }
]);

// 13. TOP SPENDING CUSTOMERS

db.orders.aggregate([
  {
    $group: {
      _id: "$userId",
      totalSpent: { $sum: "$totalAmount" },
      totalOrders: { $sum: 1 }
    }
  },
  { $sort: { totalSpent: -1 } },
  { $limit: 5 },
  {
    $lookup: {
      from: "users",
      localField: "_id",
      foreignField: "_id",
      as: "customer"
    }
  },
  { $unwind: "$customer" },
  {
    $project: {
      name: "$customer.name",
      totalSpent: 1,
      totalOrders: 1
    }
  }
]);

// 14. REVENUE REPORT

db.orders.aggregate([
  { $match: { status: "delivered" } },
  {
    $group: {
      _id: null,
      totalRevenue: { $sum: "$totalAmount" },
      totalOrders: { $sum: 1 },
      averageOrderValue: { $avg: "$totalAmount" }
    }
  }
]);

// 15. FACET - MULTIPLE REPORTS

db.products.aggregate([
  {
    $facet: {
      expensiveProducts: [
        { $match: { price: { $gt: 10000 } } },
        { $sort: { price: -1 } }
      ],
      cheapProducts: [
        { $match: { price: { $lt: 5000 } } },
        { $sort: { price: 1 } }
      ],
      categoryStats: [
        {
          $group: {
            _id: "$category",
            count: { $sum: 1 },
            averagePrice: { $avg: "$price" }
          }
        }
      ],
      stockReport: [
        {
          $group: {
            _id: null,
            totalStock: { $sum: "$stock" },
            totalProducts: { $sum: 1 }
          }
        }
      ]
    }
  }
]);

// 16. INDEXING

db.users.createIndex(
  { email: 1 },
  { unique: true }
);

db.products.createIndex({ price: -1 });

db.products.createIndex({
  category: 1,
  price: -1
});

db.products.createIndex({
  name: "text",
  category: "text"
});

// 17. TEXT SEARCH

db.products.find({
  $text: { $search: "Laptop" }
});

// 18. BULK WRITE

db.products.bulkWrite([
  {
    updateOne: {
      filter: { name: "Laptop" },
      update: { $inc: { stock: 5 } }
    }
  },
  {
    updateOne: {
      filter: { name: "Smartphone" },
      update: { $set: { featured: true } }
    }
  },
  {
    insertOne: {
      document: {
        name: "Gaming Mouse",
        price: 2500,
        stock: 25,
        category: "Accessories"
      }
    }
  }
]);

// 19. LOW STOCK ALERT

db.products.find({
  stock: { $lt: 10 }
});

// 20. UNWIND ARRAY EXAMPLE

db.products.aggregate([
  { $unwind: "$tags" },
  {
    $group: {
      _id: "$tags",
      totalProducts: { $sum: 1 }
    }
  }
]);

// 21. QUERY PERFORMANCE

db.products.find({
  category: "Electronics"
}).explain("executionStats");

// 22. FINAL DATABASE REPORT

print("========== DATABASE SUMMARY ==========");

print("Total Users: " + db.users.countDocuments());
print("Total Products: " + db.products.countDocuments());
print("Total Orders: " + db.orders.countDocuments());
print("Total Payments: " + db.payments.countDocuments());
print("Total Reviews: " + db.reviews.countDocuments());

print("========== PROJECT COMPLETED ==========");
