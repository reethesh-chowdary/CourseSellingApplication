const express = require("express")
const { Router } = express
const courseRouter = Router()
const { PurchasesModel, CourseModel } = require("../dbs")
const { userAuth } = require("../middlewares/userMW")
const mongoose = require('mongoose');

courseRouter.post("/purchase", userAuth, async function (req, res) {
    try {
        const courseId = req.query.courseId;
        const userId = req.userid;

        if (!courseId || !mongoose.Types.ObjectId.isValid(courseId)) {
            return res.status(400).json({ message: "Invalid course ID" });
        }

        const existingPurchase = await PurchasesModel.findOne({ userId, courseId });
        if (existingPurchase) {
            return res.status(409).json({ message: "You have already purchased this course" });
        }

        await PurchasesModel.create({
            userId,
            courseId
        });

        res.json({
            message: "Successfully Purchased"
        });
    } catch (err) {
        res.status(500).json({ message: "Failed to purchase course" });
    }
})

courseRouter.get("/", async function (req, res) {
    const courses = await CourseModel.find({})
    res.json(
        { courses }
    )
})



module.exports = {
    courseRouter: courseRouter
}