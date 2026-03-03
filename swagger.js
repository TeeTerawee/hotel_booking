/**
 * @swagger
 * /register:
 *   post:
 *     summary: Register new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, telephone, email, password]
 *             properties:
 *               name:
 *                 type: string
 *                 example: John Doe
 *               telephone:
 *                 type: string
 *                 example: "0812345678"
 *               email:
 *                 type: string
 *                 example: john@gmail.com
 *               password:
 *                 type: string
 *                 example: 123456
 *     responses:
 *       201:
 *         description: Registered successfully
 *       409:
 *         description: Email already exists
 */

/**
 * @swagger
 * /login:
 *   post:
 *     summary: Login user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *                 example: john@gmail.com
 *               password:
 *                 type: string
 *                 example: 123456
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: Invalid credentials
 */

/**
 * @swagger
 * /logout:
 *   post:
 *     summary: Logout user
 *     tags: [Auth]
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: Logout successful
 */

/**
 * @swagger
 * /hotels:
 *   get:
 *     summary: Get hotel list
 *     tags: [Hotels]
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: List of hotels
 */

/**
 * @swagger
 * /bookings:
 *   post:
 *     summary: Create booking (max 3 nights)
 *     tags: [Bookings]
 *     security:
 *       - cookieAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [hotel_id, check_in, nights]
 *             properties:
 *               hotel_id:
 *                 type: integer
 *                 example: 1
 *               check_in:
 *                 type: string
 *                 format: date
 *                 example: "2026-03-10"
 *               nights:
 *                 type: integer
 *                 example: 2
 *     responses:
 *       201:
 *         description: Booking created
 *       400:
 *         description: Max 3 nights allowed
 */


/**
 * @swagger
 * /bookings:
 *   get:
 *     summary: Get user bookings
 *     tags: [Bookings]
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: User booking list
 */

/**
 * @swagger
 * /bookings/{id}:
 *   put:
 *     summary: Update own booking
 *     tags: [Bookings]
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               check_in:
 *                 type: string
 *                 example: "2026-03-15"
 *               nights:
 *                 type: integer
 *                 example: 3
 *     responses:
 *       200:
 *         description: Booking updated
 *       404:
 *         description: Booking not found
 */

/**
 * @swagger
 * /bookings/{id}:
 *   delete:
 *     summary: Delete own booking
 *     tags: [Bookings]
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Booking deleted
 */

/**
 * @swagger
 * /admin/bookings:
 *   get:
 *     summary: Admin get all bookings
 *     tags: [Admin]
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: All bookings
 */

/**
 * @swagger
 * /admin/bookings/{id}:
 *   put:
 *     summary: Admin update booking
 *     tags: [Admin]
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             properties:
 *               hotel_id:
 *                 type: integer
 *               check_in:
 *                 type: string
 *               nights:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Admin updated booking
 */

/**
 * @swagger
 * /admin/bookings/{id}:
 *   delete:
 *     summary: Admin delete booking
 *     tags: [Admin]
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Admin deleted booking
 */