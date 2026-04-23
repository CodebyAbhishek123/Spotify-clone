const express = require('express');
const authControllers = require('../controllers/auth.controllers');


const router= express.Router();

  // Handle user registration logic here
router.post('/register', authControllers.registerUser);
 
router.post('/login', authControllers.loginUser);


router.post('/logout', authControllers.logoutUser);
router.get('/logout', authControllers.logoutUser);




module.exports=router;
