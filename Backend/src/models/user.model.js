import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";


const userSchema = new Schema({
  username: {
    type: String,
    required: true,
    unique:true,
    lowercase: true,
    trim: true,
  },
    email: {
      type:String,
      required: true,
      unique: true,
      lowercase: true,
      trim:true
    },
    password: {
      type: String,
      required: true,

    }
}, { timestamps: true });

userSchema.pre("save", async function () {
  if (this.isModified("password")) {
    this.password=await bcrypt.hash(this.password, 12);
  }
})
userSchema.methods.isPasswordCorrect = async function (password) {
  return await bcrypt.compare(password, this.password);
};

export const User = mongoose.model("User", userSchema);