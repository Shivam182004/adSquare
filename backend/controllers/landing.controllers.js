import InterestedPerson from "../models/interestedPerson.js";
export const saveInterestedPerson = async (req, res) => {
  try {
    const { company, email, firstName, lastName, goals, monthlyAdSpend } =
      req.body;

    if (!email || !firstName || !lastName) {
      return res
        .status(400)
        .json({ message: "Email, first name, and last name are required" });
    }

    const existingPerson = await InterestedPerson.findOne({ email });
    if (existingPerson) {
      return res.status(400).json({ message: "This email is already registered" });
    }

    const newPerson = new InterestedPerson({
      company,
      email,
      firstName,
      lastName,
      goals,
      monthlyAdSpend,
    });

    await newPerson.save();

    res
      .status(201)
      .json({ message: "Interested person saved successfully", data: newPerson });
  } catch (error) {
    console.error("Error saving interested person:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
