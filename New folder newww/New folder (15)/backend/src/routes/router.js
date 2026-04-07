const express = require('express');
const { add, get, getOne, update, del, Register, LoginUser, LogoutUser, add_1, get_1, update_1, del_1,  } = require('../controller/api');
const router = express.Router();


router.post('/add', add);
router.get('/get', get);
router.get('/get/:id', getOne);
router.put("/update/:id", update);
router.delete('/delete/:id', del);

router.post("/register", Register);
router.post("/login", LoginUser);
router.put("/logout", LogoutUser);

router.post("/add", add_1);
router.get('/get', get_1);
router.put("/update/:id", update_1);
router.delete('/delete/:id', del_1);

router.get('/search',get_1);


module.exports = router;