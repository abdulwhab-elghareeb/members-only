const { body, validationResult } = require("express-validator");

const alphaErrorMessage = "Must only contain letters.";
const emptyErrorMessage = "Must not be empty.";
const lengthErrorMessage = (min = 2, max = 40) => {
  return `Must be between ${min} and ${max} characters.`;
};

const validateSignUpFields = [
  body("firstName")
    .trim()
    .notEmpty()
    .withMessage(emptyErrorMessage)
    .isAlpha()
    .withMessage(alphaErrorMessage)
    .isLength({ min: 2, max: 40 })
    .withMessage(lengthErrorMessage()),
  body("lastName")
    .trim()
    .notEmpty()
    .withMessage(emptyErrorMessage)
    .isAlpha()
    .withMessage(alphaErrorMessage)
    .isLength({ min: 2, max: 40 })
    .withMessage(lengthErrorMessage()),
  body("username")
    .trim()
    .notEmpty()
    .withMessage(emptyErrorMessage)
    .isEmail()
    .withMessage("Must be a valid email")
    .isLength({ min: 1, max: 60 })
    .withMessage(lengthErrorMessage(1, 60)),
  body("password")
    .trim()
    .notEmpty()
    .withMessage(emptyErrorMessage)
    .custom((value) => !/\s/.test(value))
    .withMessage("Must not contain spaces")
    .isLength({ min: 8 })
    .withMessage("Must be at least 8 characters long"),
  body("passwordConfirmation")
    .trim()
    .custom((value, { req }) => value === req.body.password)
    .withMessage("Passwords must match"),
];

function getAllMessages(req, res) {}
function addMessageGet(req, res) {}
function addMessagePost(req, res) {}
function signUpGet(req, res) {
  res.render("./pages/signUp");
}

const signUpPost = [
  validateSignUpFields,
  (req, res) => {
    const errors = validationResult(req);
    console.log(errors);
    if (!errors.isEmpty()) {
      return res.status(400).render("./pages/signUp", {
        errors: errors.array(),
        formData: req.body,
      });
    }
  },
];

function logInGet(req, res) {}
function logInPost(req, res) {}
function joinClubGet(req, res) {}
function joinClubPost(req, res) {}
function becomeAdminGet(req, res) {}
function becomeAdminPost(req, res) {}

module.exports = {
  getAllMessages,
  addMessageGet,
  addMessagePost,
  signUpGet,
  signUpPost,
  logInGet,
  logInPost,
  joinClubGet,
  joinClubPost,
  becomeAdminGet,
  becomeAdminPost,
};
