import { Order } from '../models/order.model.js';
import { Product } from '../models/product.model.js';
import { Review } from '../models/review.model.js';




export async function createOrder(req, res) {
    try {
        const user = req.user;
        const {orderItems, shippingAddress, paymentResult, totalPrice} = req.body;

        if(!orderItems || orderItems.length === 0)
            return res.status(400).json({ message: 'No order items provided' });

        for(const item of orderItems) { 
            const product = await Product.findById(item.product._id);
            if(!product){
                return res.status(404).json({ error:  `Product ${item.name} not found`});
            }
            if(product.stock < item.quantity) {
                return res.status(400).json({ error: `Product ${product.name} stock is less than ${item.quantity}` });
            }

     }

     const order = await Order.create({
        user: user._id,
        clerkId: user.clerkId,
        orderItems,
        shippingAddress,
        paymentResult,
        totalPrice
    });

    for(const item of orderItems){
        await Product.findByIdAndUpdate(item.product._id, { $inc: { stock: -item.quantity } });

    }

    res.status(201).json({ message: 'Order created successfully',order });


    
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

export async function getUserOrders(req, res) {
    try {
        const orders = await Order.find({ clerkId: req.user.clerkId })
        .populate('orderItems.product')
        .sort({ createdAt: -1 });


        const orderWithReviewStatus = await Promise.all(orders.map(async (order) => {
            const review = await Review.findOne({ orderId: order._id });
            const reviewOrderIds = new Set(review.map((review) => review.orderId.toString()));
            return {
                ...order.toObject(),
                hasReviewed: reviewOrderIds.has(order._id.toString())
            };
        }));
        
        res.status(200).json({ orders: orderWithReviewStatus });


    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal Server Error' });
    }

}

