import mongoose from "mongoose";

const logSchema = new mongoose.Schema(
  {
    level: {
      type: String, // info, warning, error
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    meta: {
      type: Object,
    },
  },
  { timestamps: true }
);

const Log = mongoose.model("Log", logSchema);
export default Log;
