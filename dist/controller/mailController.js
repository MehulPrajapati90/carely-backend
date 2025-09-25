import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();
import { z } from "zod";
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});
const contactSchema = z.object({
    name: z.string().max(50, "Name must be at most 50 characters"),
    email: z.string().email("Invalid email address"),
    phone: z.coerce.number()
        .int("Phone must be an integer")
        .refine(num => num.toString().length === 10, {
        message: "Phone must be exactly 10 digits",
    }),
    message: z.string().max(500, "Message must be at most 500 characters"),
});
const contactSupportSchema = z.object({
    name: z.string().max(50, "Name must be at most 50 characters"),
    email: z.string().email("Invalid email address"),
    phone: z.coerce
        .number()
        .int("Phone must be an integer")
        .refine((num) => num.toString().length === 10, {
        message: "Phone must be exactly 10 digits",
    }),
    message: z.string().max(500, "Message must be at most 500 characters"),
    issue: z.string().max(500, "Issue must be at most 500 characters"),
    taboo: z.string().max(500, "Taboo must be at most 500 characters"),
    age: z.coerce.number().max(150, "Age should be below 150!"),
    gender: z.enum(["male", "female"]),
    height: z.coerce.number().max(280, "Height must be less than 280cm"),
    weight: z.coerce.number().max(300, "Weight must be less than 300kg-s"),
});
export const mailSenderContact = async (req, res) => {
    try {
        const parseResult = contactSchema.safeParse(req.body);
        if (!parseResult.success) {
            return res.status(400).json({ errors: parseResult.error.errors });
        }
        const { name, email, phone, message } = parseResult.data;
        if (!name || !email || !message || !phone) {
            return res.status(400).json({ error: 'Name, email, phone and message are required' });
        }
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER,
            replyTo: email,
            subject: "New Inquiry",
            text: `You have received a new Support form submission:
             \nName: ${name}
             \nEmail: ${email}
             \nPhoneNo: ${phone}
             \nMessage: ${message}`,
            html: `<p>You have received a new Support form submission:</p>
             <ul>
               <li><strong>Name:</strong> ${name}</li>
               <li><strong>Email:</strong> ${email}</li>
               <li><strong>Phone no.:</strong> ${phone}</li>
               <li><strong>Message:</strong> ${message}</li>
             </ul>`
        };
        await transporter.sendMail(mailOptions);
        res.status(200).json({ success: true, message: 'Message sent successfully!' });
    }
    catch (error) {
        console.error('Error sending email:', error);
        res.status(500).json({ success: false, message: 'Failed to send message' });
    }
};
export const mailSupport = async (req, res) => {
    try {
        const { name, email, phone, message, taboo, age, height, gender, weight, issue } = contactSupportSchema.parse(req.body);
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER,
            replyTo: email,
            subject: "New Inquiry",
            text: `You have received a new contact form submission:
         \nName: ${name}
         \nEmail: ${email}
         \nPhone No.: ${phone}
         \nTaboo: ${taboo}
         \nAge: ${age}
         \nHeight: ${height}
         \nGender: ${gender}
         \nWeight: ${weight}
         \nIssue: ${issue},
         \nMessage: ${message}`,
            html: `<p>You have received a new contact form submission:</p>
         <ul>
           <li><strong>Name:</strong> ${name}</li>
           <li><strong>Email:</strong> ${email}</li>
           <li><strong>Phone No.:</strong> ${phone}</li>
           <li><strong>Taboo:</strong> ${taboo}</li>
           <li><strong>Age:</strong> ${age}</li>
           <li><strong>Height:</strong> ${height}</li>
           <li><strong>Gender:</strong> ${gender}</li>
           <li><strong>Weight:</strong> ${weight}</li>
           <li><strong>Issue:</strong> ${issue}</li>
           <li><strong>Message:</strong> ${message}</li>
         </ul>`
        };
        await transporter.sendMail(mailOptions);
        res.status(200).json({ success: true, message: 'Message sent successfully!' });
    }
    catch (e) {
        console.error('Error sending email:', e);
        if (e instanceof z.ZodError) {
            return res.status(400).json({
                success: false,
                message: "Validation error",
                errors: e.errors.map((err) => err.message),
            });
        }
        res.status(500).json({ success: false, message: 'Failed to send message' });
    }
};
//# sourceMappingURL=mailController.js.map