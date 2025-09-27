


const mongoose = require('mongoose')

const UserSchema = new mongoose.Schema({
    // const GroupSchema = new mongoose.Schema({
    imageId:String,
    productName:String,
        productPrice:Number,
        productQuantity:Number,
          // category: String // ← must exist!

  category: {
    type: String,
    required: true // ✅ now every product must have a category
  },
    count:Number,

  //   count: {
  //   type: Number,
  //   default: 1   // ✅ يبدأ من 1
  // }
    isNewProduct: { type: Boolean, default: false } ,// ✅ جديد أو لا
    unit: { type: String, enum: ["pcs", "kg"], default: "pcs" } // ✅ جديد
  // unit: String 
})
const UserModel = mongoose.model("users",UserSchema)
// const UserModel = mongoose.model("products",UserSchema)

module.exports = UserModel

// const GroupModel = mongoose.model("groups", GroupSchema);
// module.exports = GroupModel;





// const mongoose = require('mongoose');

// const UserSchema = new mongoose.Schema({
//   imageId: { type: String, required: true },
//   productName: { type: String, required: true },
//   productPrice: { type: Number, required: true },
//   productQuantity: { type: Number, required: true },

//   category: { 
//     type: String, 
//     required: [true, "Category is required"] 
//   },

//   count: { type: Number, default: 1 },

//   isNewProduct: { type: Boolean, default: false },

//   unit: { type: String, enum: ["pcs", "kg"], default: "pcs" }
// }, { timestamps: true });

// const UserModel = mongoose.model("users", UserSchema);

// module.exports = UserModel;
