const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(  //Defines the structure of data that we want to store in MongoDB.
    {
        name: {
            type: String,
            required: true,
            trim: true  //Removes extra spaces from beginning and end
        },

        email: {
            type: String,
            required: true,
            unique: true, //Another user cannot register using the same email address.
            lowercase: true,
            trim: true
        },

        password: {
            type: String,
            required: true,
            minlength: 6
        },
        //User subs plan
        plan: {
            type: String,
            enum: ["free", "pro"],
            default: "free",
        },
        //No. of I generations used this month
        monthlyUsage: {
            type: Number,
            default: 0,
            min: 0,
        },
        // Date when monthly usage resets
        usageResetDate: {
            type: Date,
            default: () => {
                const now = new Date();

                return new Date(
                    now.getFullYear(),
                    now.getMonth() + 1,
                    1
                );
            },
        },
    },
    {
        timestamps: true   //This is the second argument of mongoose.Schema().
    }
);

const User = mongoose.model("User", userSchema);  //mongoose.model() creates a model using our schema.

module.exports = User;
