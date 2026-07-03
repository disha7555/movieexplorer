import mongoose from 'mongoose';


const contactSchema = new mongoose.Schema({

    username: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    message: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true,
        unique: true
    },
   
},{
    timestamps: true
});
//exporting the model
const Contact = mongoose.models.Contact || mongoose.model('Contact', contactSchema);
export default Contact;
