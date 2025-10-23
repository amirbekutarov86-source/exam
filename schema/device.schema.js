const { model, Schema } = require("mongoose");

const Device = new Schema({
  userId: { type: String, required: true },
  devices: [
    {
      username: String,
      deviceName: String,
    },
  ],
});

const DeviceSchema = model("device", Device);
module.exports = DeviceSchema;
