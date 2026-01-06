import { Router } from 'express';
import { addAddress } from '../controllers/user.controller.js';
import { protectRoute, getAddress, updateAddress, deleteAddress } from '../middleware/auth.middleware';


const router = Router();

router.use(protectRoute);

//address route
router.post('/addresses', addAddress) 
router.get('/addresses', getAddress) 
router.put('/addresses/:addressId', updateAddress) 
router.delete('/addresses/:addressId', deleteAddress) 

//wishlist route
router.post('/wishlist', addToWishlist) 
router.get('/wishlist', getWishlist) 
router.delete('/wishlist/:productId', removeFromWishlist) 






export default router;
