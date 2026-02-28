const Contact = require("../model/emailidSchema");
const appendToSheet = require("../utils/googleSheet");

exports.createContact = async (req, res) => {
  try {
    const { user_name, user_mobile, user_email, user_service, message } =
      req.body;

    const contact = await Contact.create(req.body);

    // Send to Google Sheet
    await appendToSheet([
      user_name,
      user_mobile,
      user_email,
      user_service,
      message,
      new Date().toLocaleString(),
    ]);

    res.status(201).json({
      success: true,
      message: "Form submitted successfully",
    });
  } catch (error) {
    console.log(error);
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Email or Mobile already exists",
      });
    }

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
