const Contact = require("../models/Contact");

// Create Contact Message
exports.createContact = async (
  req,
  res
) => {
  try {
    const {
      name,
      email,
      phone,
      subject,
      message,
    } = req.body;

    const contact =
      await Contact.create({
        name,
        email,
        phone,
        subject,
        message,
      });

    res.status(201).json({
      success: true,
      message:
        "Your enquiry has been submitted successfully",
      contact,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Contacts (Admin)
exports.getContacts = async (
  req,
  res
) => {
  try {
    const contacts =
      await Contact.find().sort({
        createdAt: -1,
      });

    res.status(200).json({
      success: true,
      count: contacts.length,
      contacts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Single Contact
exports.getContact = async (
  req,
  res
) => {
  try {
    const contact =
      await Contact.findById(
        req.params.id
      );

    if (!contact) {
      return res.status(404).json({
        success: false,
        message:
          "Contact request not found",
      });
    }

    res.status(200).json({
      success: true,
      contact,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Status
exports.updateContactStatus =
  async (req, res) => {
    try {
      const contact =
        await Contact.findByIdAndUpdate(
          req.params.id,
          {
            status: req.body.status,
          },
          {
            new: true,
          }
        );

      res.status(200).json({
        success: true,
        contact,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };

// Delete Contact
exports.deleteContact =
  async (req, res) => {
    try {
      await Contact.findByIdAndDelete(
        req.params.id
      );

      res.status(200).json({
        success: true,
        message:
          "Contact enquiry deleted",
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };