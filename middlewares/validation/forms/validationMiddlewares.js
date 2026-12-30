const { body } = require("express-validator");
const personQueries = require("../../../db/queries/Person");
const validateFields = require("./validateFields");
const argon2 = require("argon2");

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
    .custom(async (email) => {
      if (await personQueries.doesUsernameExist(email)) {
        throw new Error();
      }
    })
    .withMessage("Email already in use")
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

const validateJoinClubFields = body("secretCode")
  .custom((val) => val === process.env.MEMBERS_SECRET_CODE)
  .withMessage("Incorrect code.");

module.exports = {
  signUp: validateFields(validateSignUpFields, "pages/signUp"),
  joinClub: validateFields(validateJoinClubFields, "pages/joinClub"),
};
