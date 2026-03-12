const express = require('express');
const verifyAuth = require('../middleware/verifyauth.middleware');
const Note = require('../schema/note.model');

const router = express.Router()

router.post('/create', verifyAuth, async (req, res) => {
    const { title, description, tag, image, isPrivate } = req.body

    try {
        const note = await Note.create({ title, description, tag, image, isPrivate, createdBy: req.user })
        res.send({
            success: true,
            message: "Note created successfully",
            note
        })
    } catch (error) {
        const message = Object.values(error.errors)[0].message
        if (!message) message = "internal error"
        res.send({
            success: false,
            message

        })
    }


})

router.get('/public', async (req, res) => {

    try {
        const notes = await Note.find({ isPrivate: false }).populate('createdBy', '-password');
        res.status(200).send({
            success: true,
            message: "Notes Fetch successfully",
            notes
        })
    } catch (error) {
        res.status(500).send(
            {
                success: false,
                message: error.message
                
            }
        )
    }
})
router.get('/yournote', verifyAuth, async (req, res) => {

    try {
        const notes = await Note.find({ createdBy: req.user._id }).populate('createdBy', '-password');
        res.status(200).send({
            success: true,
            message: "Notes Fetch successfully",
            notes
        })
    } catch (error) {
        res.status(500).send("internal Server ERROR")
    }
})

router.put('/update', verifyAuth, async (req, res) => {

    try {
        const res = Note.findById(req.body)
    } catch (error) {

    }
})

router.delete('/delete', async (req, res) => { })

module.exports = router;