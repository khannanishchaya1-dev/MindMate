const express = require("express");
const protect = require("../middleware/auth");
const Note = require("../models/note");
const summarizeText = require("../utils/summarizer");
const getScore = require("../utils/searchScore");

const router = express.Router();
//CREATE NOTE
router.post("/",protect,async (req,res)=>{
  const {title,content,tags}=req.body
  const summary = summarizeText(content);
  try{
  const note=await Note.create({
    user:req.user._id,
    title,
    content,
    tags,
    summary,

  });
  res.status(201).json(note);
}catch(err){
  res.status(500).json({message:err.message});
}
})
 // GET ALL USER NOTES
router.get("/",protect,async (req,res)=>{
  
  try{
  const notes=await Note.find({user:req.user._id});
  res.status(200).json(notes);
}catch(err){
  res.status(500).json({message:err.message});
}
})
//serach notes
router.get("/search", protect, async (req, res) => {
  try {
    const query = req.query.q;
    if (!query) return res.json([]);

    const queryWords = query.toLowerCase().split(" ");

    const notes = await Note.find({ user: req.user._id });

    const scoredNotes = notes
      .map(note => {
        const text =
          note.title + " " + note.summary + " " + note.tags.join(" ");

        const score = getScore(text, queryWords);

        return { note, score };
      })
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .map(item => item.note);

    res.json(scoredNotes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
//UPDATE NOTE
router.put("/:id", protect, async (req, res) => {
  try {
    const {text,content}=req.body
    const summary = summarizeText(req.body.content);
    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      {text,content,summary},
      { new: true }
    );


    if (!note)
      return res.status(404).json({ message: "Note not found" });

    res.json(note);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
router.delete("/:id", protect, async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!note)
      return res.status(404).json({ message: "Note not found" });

    res.json({ message: "Note deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
