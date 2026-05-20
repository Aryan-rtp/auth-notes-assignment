const express = require("express");
const router = express.Router();

const Note = require("../models/note.model");
const { check_user } = require("../middleware/check.middleware");

router.post("/create", check_user, async (req, res) => {
    try {
        const { title, content } = req.body;
        const note = await Note.create({
            title,
            content,
            createdBy: req.user._id
        });
        res.status(201).json(note);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


router.get("/",  check_user , async (req, res) => {

    try {

        if(req.user.role == "admin"){
            const notes = await Note.find();
            return res.json(notes);
        }
        const notes = await Note.find({
            createdBy: req.user._id
        });
        

        res.json(notes);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
});

router.get("/:id", check_user, async (req, res) => {

    try {
        const note = await Note.findOne({
            _id: req.params.id,
            createdBy: req.user._id
        });
        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }
        res.json(note);
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }   
});

router.put("/:id", check_user, async (req, res) => {

    try {

        const note = await Note.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(note);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
});

router.delete("/:id", check_user, async (req, res) => {

    try {

        await Note.findByIdAndDelete(req.params.id);

        res.json({
            message: "Note deleted"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;