const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    content: {
      type: String,
      required: true,
    },

    tags: [
      {
        type: String,
      },
    ],

    isArchived: {
      type: Boolean,
      default: false,
    },
    summary: {
  type: String,
  default: "",
},
folder: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Folder",
  default: null,
},


  },
  { timestamps: true }
);
noteSchema.index({ user: 1 });
noteSchema.index({ user: 1, folder: 1 });
noteSchema.index({ createdAt: -1 });


module.exports = mongoose.model("Note", noteSchema);
