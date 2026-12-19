const mongoose = require('mongoose')

const PaymentSchema = mongoose.Schema(

    {
        userId :{

            type : String ,
            required : [true, 'Name field required']
        },
        name :{
            type : String ,
            required : [true, 'Name field required']
        },
        
        email:{
            type : String ,
            required : [true, 'Email field required']
        },

        paymentId:{
            type : String ,
            required : [true, 'paymentId field required']
        },

        // paymentDetails : {
        //     type : Object,
        //     required :  [true, 'paymentDetails field required']
        // }
        
    },

    { timestamps: true } 
)


const Payment = mongoose.model("payment",PaymentSchema)

module.exports = Payment



const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
const stripe = stripeSecretKey ? require("stripe")(stripeSecretKey) : null;

async function createCheckoutSession(item, id, clientOrigin) {
    if (!stripe) {
        throw new Error("STRIPE_SECRET_KEY environment variable is not configured");
    }
    const baseUrl = clientOrigin || process.env.CLIENT_URL || "http://localhost:3000";
    const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: item,
        mode: "payment",
        success_url: `${baseUrl}/home/courseDetails/${id}?status=success`,
        cancel_url: `${baseUrl}/home/courseDetails/${id}?status=failed`
    });
    return {id:session.id, couseid:id,other:session,};
}

module.exports = { createCheckoutSession };

