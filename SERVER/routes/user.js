
const express = require("express")
const { Router } = express
const { z } = require("zod")
const bcrypt = require("bcrypt");
const userRouter = Router()
const { UserModel, PurchasesModel, CourseModel } = require("../dbs")
const jwt = require("jsonwebtoken")
const { jwt_user_secret } = require("../config")
const { userAuth } = require("../middlewares/userMW")

userRouter.post("/signup", async function (req, res) {
    try {
        const requiredBody = z.object({
            email: z.string().min(3).max(100),
            firstname: z.string().min(3).max(100),
            lastname: z.string().min(3).max(100),
            password: z.string().min(3).max(30)
        })
        const parsedDataWithSuccess = requiredBody.safeParse(req.body)

        if (!parsedDataWithSuccess.success) {
            return res.status(400).json({
                message: "Incorrect format",
                error: parsedDataWithSuccess.error
            })
        }
        const { password, firstname, lastname } = req.body;
        const email = req.body.email.trim().toLowerCase();

        const hashedPassword = await bcrypt.hash(password, 5)
        await UserModel.create({
            email,
            password: hashedPassword,
            firstname,
            lastname
        })
        res.json({
            message: "You are Successfully Signed Up"
        })
    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({
                message: "An account with this email already exists"
            })
        }
        res.status(500).json({
            message: "Failed to sign up"
        })
    }
})

userRouter.post("/signin", async function (req, res) {
    try {
        const { password } = req.body;
        const email = req.body.email?.trim().toLowerCase();

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const user = await UserModel.findOne({ email });
        if (!user) {
            return res.status(403).json({
                message: "User not found"
            });
        }

        const passwordMatch = await bcrypt.compare(password, user.password);

        if (passwordMatch) {
            const token = jwt.sign({
                userid: user._id.toString()
            }, jwt_user_secret);

            res.json({ token });
        } else {
            res.status(403).json({
                message: "Incorrect credentials"
            });
        }
    } catch (err) {
        res.status(500).json({ message: "Failed to sign in" });
    }
})


userRouter.get("/purchases", userAuth, async function (req, res) {

    const userId = req.userid;

    // Step 1: Get all purchases by this user
    const purchases = await PurchasesModel.find({ userId });



    // console.log(purchases)

    // Step 2: Loop through each purchase and get the course
    const courseIds = purchases.map(p => p.courseId);
    const courses = await CourseModel.find({ _id: { $in: courseIds } });
    console.log(courses)
    res.json({
        allCourses: courses
    });
})


module.exports = {
    userRouter: userRouter
}