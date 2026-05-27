const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("../config/db");
const User = require("../models/User");
const Task = require("../models/Task");
const bcrypt = require("bcryptjs");

const seed = async () => {
  try {
    await connectDB();

    // clear existing data
    await User.deleteMany({});
    await Task.deleteMany({});

    const hashedPassword = await bcrypt.hash(
      "password123",
      10
    );

    const user = await User.create({
      name: "Ramesh",
      email: "ramesh@test.com",
      password: "password@123",
    });

    const tasks = await Task.insertMany([
      {
        title: "Buy groceries",
        description: "Milk, Eggs, Bread",
        status: "Pending",
        user: user._id,
      },
      {
        title: "Finish report",
        description: "Complete monthly report",
        status: "Pending",
        user: user._id,
      },
      {
        title: "Pay bills",
        description: "Electricity and Internet",
        status: "Completed",
        user: user._id,
      },
    ]);

    console.log("Seeded user:", {
      _id: user._id,
      name: user.name,
      email: user.email,
    });

    console.log("Seeded tasks:", tasks.map((t) => ({
      _id: t._id,
      title: t.title,
    })));

    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
};

seed();
