import Test from "../models/Test";


export const createTest = async (req, res) => {
  try {
    const doc = await Test.create({ name: "Hello Mongo" });
    res.json(doc);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTests = async (req, res) => {
  try {
    const data = await Test.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};