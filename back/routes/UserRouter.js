const express = require('express')
const router = express.Router()
const controller = require('../controllers/UserController')
const { auth } = require('../middleware/auth')

router.post('/login', controller.login)
router.post('/signup', controller.signup)
router.get('/logout', controller.logout)
router.put('/:id', auth, controller.putUser)
router.delete('/:id', auth, controller.deleteUser)
module.exports = router 