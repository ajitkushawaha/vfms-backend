const express = require("express");
const Contact = require("../modules/contact");
const router = express.Router();

router.post("/api/contact", async (req, res) => {
  try {
    const { name, email, number, company, message } = req.body;

    // Validation
    if (!name || !email || !number || !message) {
      return res.status(400).json({ 
        success: false,
        message: "Name, email, number, and message are required" 
      });
    }

    const contact = new Contact({
      name,
      email,
      number,
      company,
      message,
    });
    
    await contact.save();

    res.status(200).json({ 
      success: true,
      message: "Contact form submitted successfully",
      data: contact 
    });
  } catch (error) {
    console.error("Contact submission error:", error);
    res.status(500).json({ 
      success: false,
      message: "Error submitting contact form",
      error: error.message 
    });
  }
});

router.get("/api/contacts", async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json({ 
      success: true,
      data: contacts 
    });
  } catch (error) {
    console.error("Fetch contacts error:", error);
    res.status(500).json({ 
      success: false,
      message: "Error fetching contacts",
      error: error.message 
    });
  }
});

module.exports = router;
