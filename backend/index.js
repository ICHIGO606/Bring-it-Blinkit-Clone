const express = require('express');
const User = require('./db');
const cors =require('cors');
const QRCode = require('qrcode');
const app = express();
app.use(express.json());
app.use(cors());
app.post("/signup", async (req, res) => {
    const { email, password ,username} = req.body;
    const user = await User.findOne({ email: email, username: username });
    if (user) {
        return res.status(400).send("user already exists");
    }
    const newUser = new User({ email, password, username });
    await newUser.save();
    return res.status(200).send(newUser.username);
})

app.post("/login", async (req, res) => {
    const { password, username } = req.body;
    const user = await User.findOne({ password: password,username: username });
    if (!user) {
        return res.status(400).send("user not found");
    }
    return res.status(200).send(user.username);
})
app.put("/update",async(req,res)=>{
    const { username, newpassword } = req.body;
    const user = await User.findOne({ username: username });
    if (!user) {
        return res.status(400).send("user not found");
    }
    user.password =  newpassword;
    await user.save();
    return res.status(200).send("password updated successfully");
})

app.post("/addtocart", async (req, res) => {
    const { username, id, name, image, price, mrp, unit } = req.body;

    if (!username || !id) {
        return res.status(400).send("Missing required fields");
    }

    try {
        const user = await User.findOne({ username });

        if (!user) {
            return res.status(404).send("User not found");
        }

        const newItem = { id, name, image, price, mrp, unit: unit || 0 };
        const existingItemIndex = user.addTocart.findIndex(item => item.id === id);

        if (existingItemIndex === -1 && unit > 0) {
            user.addTocart.push(newItem); // Add new item
        } else if (existingItemIndex !== -1) {
            user.addTocart[existingItemIndex].unit = unit; // Update item
            if (unit === 0) {
                user.addTocart.splice(existingItemIndex, 1); // Remove if quantity is 0
            }
        }

        await user.save();
        return res.status(200).send("Item updated in cart");
    } catch (error) {
        console.error(error);
        return res.status(500).send("Server error");
    }
});

app.post("/getfromcart", async (req, res) => {
    const { username } = req.body;

    if (!username) {
        return res.status(400).send("Username is required");
    }

    try {
        const user = await User.findOne({ username });

        if (!user) {
            return res.status(404).send("User not found");
        }

        return res.status(200).json(user.addTocart || []);
    } catch (error) {
        console.error(error);
        return res.status(500).send("Server error");
    }
});

app.post("/payment", async (req, res) => {
    const { username, totalAmount } = req.body;

    if (!username || !totalAmount) {
        return res.status(400).send("Missing required fields");
    }

    try {
        // Replace this with your UPI ID
        const upiId = "keshavdhiman316@oksbi";

        // Format UPI payment URL
        const upiUrl = `upi://pay?pa=${upiId}&pn=Royal Bike Club&am=${totalAmount}&cu=INR`;

        // Generate QR Code
        const qrCodeData = await QRCode.toDataURL(upiUrl);

        // Return QR code and payment details
        return res.status(200).json({
            success: true,
            message: "QR code generated successfully",
            qrCodeData,
            upiId,
            totalAmount,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).send("Server error");
    }
});


app.listen(4000, () => {
    console.log("Server listening on 4000")
})

