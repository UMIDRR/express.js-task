const express = require("express");
const app = express();
app.use(express.json());
let cars = [
  {
    id: "1",
    title: "BMW",
    author: "author1",
  },
  {
    id: "2",
    title: "Mercedes",
    author: "author2",
  },
  {
    id: "3",
    title: "Audi",
    author: "author3",
  },
];
app.get("/cars", (req, res) => {
  res.status(200).json({
    message: "List of cars",
    cars,
  });
});

app.post("/cars", (req, res) => {
  const newcar = req.body;
  if (!newcar.id || !newcar.title || !newcar.author) {
    return res.status(400).json({
      message: "All fields are required",
    });
  }
  cars.push(newcar);
  res.status(200).json({
    message: "Car added successfully",
    car: newcar,
  });
});
app.get("/cars/:id", (req, res) => {
  const { id } = req.params;
  const foundcar = cars.find((cars) => cars.id === id);
  if (!foundcar) {
    return res.status(404).json({
      message: "Car not found",
    });
  }
  res.status(200).json(foundcar);
});
app.put("/cars/:id", (req, res) => {
  const { id } = req.params;
  const { title, author } = req.body;
  const foundcar = cars.find((cars) => cars.id === id);
  if (!foundcar) {
    return res.status(404).json({
      message: "Car not found",
    });
  }
  foundcar.title = title;
  foundcar.author = author;
  res.status(200).json({
    message: "Car updated successfully",
    car: foundcar,
  });
});
app.delete("/cars/:id", (req, res) => {
  const { id } = req.params;
  const foundcar = cars.find((car) => car.id === id);
  if (!foundcar) {
    return res.status(404).json({
      message: "Car not found",
       id
    });
  }
  cars = cars.filter((car) => car.id !== id);
  res.status(200).json({
    message: "Car deleted successfully",
    id
  });
});
app.listen(3300, () => {
  console.log("server is run");
});
