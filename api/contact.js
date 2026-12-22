
import nodemailer from "nodemailer";

// HTML escape function
function escapeHtml(value) {

  return value.replace(/[&<>"']/g, (char) => {

    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };

    return entities[char];

  });

}


// Contact API
export default async function handler(req, res) {

  // Only POST request allowed
  if (req.method !== "POST") {

    return res.status(405).json({
      message: "Method not allowed"
    });

  }


  try {

    const { name, email, phone, message } = req.body || {};


    // Check all fields
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof phone !== "string" ||
      typeof message !== "string"
    ) {

      return res.status(400).json({
        message: "Please fill in all the fields."
      });

    }


    // Remove extra spaces
    const cleanName = name.trim();

    const cleanEmail = email.trim();

    const cleanPhone = phone.trim();

    const cleanMessage = message.trim();


    // Name validation
    if (
      cleanName.length < 2 ||
      cleanName.length > 100 ||
      /[\r\n]/.test(cleanName)
    ) {

      return res.status(400).json({
        message: "Please enter a valid name."
      });

    }


    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      !emailPattern.test(cleanEmail) ||
      cleanEmail.length > 254 ||
      /[\r\n]/.test(cleanEmail)
    ) {

      return res.status(400).json({
        message: "Please enter a valid email address."
      });

    }


    // Phone validation
    const phonePattern = /^[6-9]\d{9}$/;

    if (!phonePattern.test(cleanPhone)) {

      return res.status(400).json({
        message: "Please enter a valid 10-digit phone number."
      });

    }


    // Message validation
    if (
      cleanMessage.length < 10 ||
      cleanMessage.length > 3000
    ) {

      return res.status(400).json({
        message: "Message must contain 10 to 3000 characters."
      });

    }


    // Gmail credentials check
    if (
      !process.env.EMAIL_USER ||
      !process.env.EMAIL_PASS
    ) {

      console.error("Gmail credentials are missing.");

      return res.status(500).json({
        message: "Email service is not configured."
      });

    }


    // Create Gmail transporter
    const transporter = nodemailer.createTransport({

      service: "gmail",

      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }

    });


    // Secure email content
    const safeName = escapeHtml(cleanName);

    const safeEmail = escapeHtml(cleanEmail);

    const safePhone = escapeHtml(cleanPhone);

    const safeMessage = escapeHtml(cleanMessage);


    // Email details
    const mailOptions = {

      from: `"Photography Portfolio" <${process.env.EMAIL_USER}>`,

      to: process.env.EMAIL_USER,

      replyTo: cleanEmail,

      subject: "New Photography Enquiry",

      text: `
New Photography Enquiry

Customer Details

Name: ${cleanName}
Email: ${cleanEmail}
Phone: ${cleanPhone}

Photography Enquiry:

${cleanMessage}

Sent from your Photography Portfolio Website.
      `,

      html: `
        <div style="
          max-width:600px;
          margin:auto;
          padding:25px;
          font-family:Arial,sans-serif;
          background:#f5f5f5;
          color:#333;
        ">

          <div style="
            background:#222;
            color:white;
            padding:20px;
            text-align:center;
          ">

            <h2>New Photography Enquiry 📸</h2>

            <p>You have received a new message!</p>

          </div>


          <div style="
            background:white;
            padding:25px;
            line-height:1.8;
          ">

            <h3>Customer Details</h3>

            <p><strong>Name:</strong> ${safeName}</p>

            <p><strong>Email:</strong> ${safeEmail}</p>

            <p><strong>Phone:</strong> ${safePhone}</p>

            <hr />

            <h3>Photography Enquiry</h3>

            <p style="
              background:#f5f5f5;
              padding:15px;
              white-space:pre-wrap;
            ">${safeMessage}</p>

            <hr />

            <p>
              Please contact the customer to discuss
              their photography requirements.
            </p>

          </div>


          <p style="
            text-align:center;
            color:#888;
            font-size:12px;
          ">
            Sent from your Photography Portfolio Website.
          </p>

        </div>
      `

    };


    // Send email
    await transporter.sendMail(mailOptions);


    // Success response
    return res.status(200).json({

      success: true,

      message: "Thank you! Your message has been sent successfully."

    });


  } catch (error) {

    console.error("Email sending error:", error);

    return res.status(500).json({

      success: false,

      message: "Unable to send your message. Please try again later."

    });

  }

}
