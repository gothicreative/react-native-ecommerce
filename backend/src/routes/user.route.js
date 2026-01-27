import { Router } from 'express';
// import { addAddress } from '../controllers/user.controller.js';
// import { protectRoute, addToWishlist, getWishlist, removeFromWishlist } from '../middleware/auth.middleware.js';
import { protectRoute, onlyAdmin } from '../middleware/auth.middleware.js';
import { addAddress, getAddress, updateAddress, deleteAddress, addToWishlist, getWishlist, removeFromWishlist } from '../controllers/user.controller.js';



const router = Router();

router.use(protectRoute, onlyAdmin);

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
