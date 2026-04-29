import mongoose from 'mongoose';

const roomSchema = mongoose.Schema(
  {
    roomNumber: {
      type: Number,
      required: true,
      unique: true,
    },
    floor: {
      type: Number,
      required: true,
    },
    sharing: {
      type: Number,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    availableBeds: {
      type: Number,
    }
  },
  {
    timestamps: true,
  }
);

const Room = mongoose.model('Room', roomSchema);

export default Room;   // ✅ THIS IS IMPORTANT