const express = require("express");
const router = express.Router();
const User = require("../models/User");
const { body, validationResult } = require("express-validator");
const bcrypt = require("bcryptjs");
var jwt = require("jsonwebtoken");
var fetchuser = require("../middleware/fetchuser");

const JWT_SECRET = "namanIsAGood$Boyy@7665";

// Route 1: Create a user using POST "/auth/createUser".
router.post(
  "/createUser",
  [
    body("name", "Enter a valid name").isLength({ min: 5 }),
    body("phone", "Enter a valid phone").isLength({ min: 1 }),
    body("password", "Enter a valid password").isLength({ min: 5 }),
  ],
  async (req, res) => {
    // If there are errors, return Bad Request with errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      // Check whether the user with this already exists
      let user = await User.findOne({ phone: req.body.phone });
      if (user) {
        return res
          .status(400)
          .json({ error: "A user with this phone is already exists." });
      }
      const salt = await bcrypt.genSalt(10);
      const secPass = await bcrypt.hash(req.body.password, salt);
      // Create user in database
      user = await User.create({
        name: req.body.name,
        phone: req.body.phone,
        password: secPass,
      });
      const data = {
        user: {
          id: user.id,
        },
      };

      //   Create a authToken for secure login
      const authToken = jwt.sign(data, JWT_SECRET);
      res.json({
        authToken: authToken,
      });
    } catch (error) {
      console.error(error.message);
      res.status(500).send("An error occured.");
    }
  }
);

// Route 2: Login a user using POST "/auth/login".
router.post(
    "/login",
    [
      body("phone", "Enter a valid phone").isLength({ min: 1 }),
      body("password", "Enter a valid password").exists(),
    ],
    async (req, res) => {
      // If there are errors, return Bad Request with errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
  
      const {phone, password} = req.body;
      try {
        // Check whether the user with this already exists
        let user = await User.findOne({phone});
        if (!user) {
          return res
            .status(400)
            .json({ error: "Enter correct credentials." });
        }
        const passwordCompare = await bcrypt.compare(password, user.password);

        if(!passwordCompare){
            return res
            .status(400)
            .json({ error: "Enter correct credentials." });
        }
        const data = {
          user: {
            id: user.id,
          },
        };
  
        //   Create a authToken for secure login
        const authToken = jwt.sign(data, JWT_SECRET);
        res.json({
          authToken: authToken,
        });
      } catch (error) {
        console.error(error.message);
        res.status(500).send("An error occured.");
      }
    }
  );
  
// Route 2: Login a user using POST "/auth/login".
router.post(
    "/loginbyPhone",
    [
      body("name", "Enter a valid name").isLength({ min: 1 }),
      body("userOtp", "Enter a valid otp").isLength({ min: 1 }),
      body("phone", "Enter a valid phone").isLength({ min: 1 }),
    ],
    async (req, res) => {
      // If there are errors, return Bad Request with errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
  
      const {phone, userOtp, name} = req.body;
      try {
        // Check whether the user with this already exists
        let user = await User.findOne({phone});
        if (!user) {
          user = new User({
            phone,
            name,
          });
  
          await user.save();
        }
        
        const response = await fetch(
          `https://2factor.in/API/V1/d06543d2-874a-11ef-8b17-0200cd936042/SMS/VERIFY3/${phone}/${userOtp}`,
          {
            method: "GET",
          }
        );
        if (response.ok) {
          const result = await response.json();
          if (result.Status === "Success") {
            const data = {
              user: {
                id: user.id,
              },
            };
      
            //   Create a authToken for secure login
            const authToken = jwt.sign(data, JWT_SECRET);
            res.json({
              status: "success",
              message: "Correct OTP",
              authToken: authToken,
            });
          }
        } else {
          res.json({
            status: "error",
            message: "Incorrect OTP"
          });
          
        }

      } catch (error) {
        console.error(error.message);
        res.status(500).send("An error occured.");
      }
    }
  );


// Route 3: Fetch user details using POST "/auth/getuser".
router.post(
    "/getuser", fetchuser, async (req, res) => {
        try {
          const userId = req.user.id;
          const user = await User.findById(userId).select('-password'); 
          res.send(user);       
      } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
      }
    }
  );

module.exports = router;
