const { body } = require("express-validator");
const personQueries = require("../../../db/queries/Person");
const validateFields = require("./validateFields");

const alphaErrorMessage = "Must only contain letters";
const emptyErrorMessage = "Must not be empty";
const lengthErrorMessage = (min = 2, max = 40) => {
  return `Must be between ${min} and ${max} characters.`;
};

const validatePasswordField = () =>
  body("password")
    .trim()
    .notEmpty()
    .withMessage(emptyErrorMessage)
    .custom((value) => !/\s/.test(value))
    .withMessage("Must not contain spaces")
    .isLength({ min: 8 })
    .withMessage("Must be at least 8 characters long");

const validateUsernameField = () =>
  body("username").trim().notEmpty().withMessage(emptyErrorMessage);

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
  validateUsernameField()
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
  validatePasswordField(),
  body("passwordConfirmation")
    .trim()
    .custom((value, { req }) => value === req.body.password)
    .withMessage("Passwords must match"),
];

const validateJoinClubFields = body("secretCode")
  .custom((val) => val === process.env.MEMBERS_SECRET_CODE)
  .withMessage("Incorrect code");

const validateBecomeAdminFields = body("secretCode")
  .custom((val) => val === process.env.ADMINS_SECRET_CODE)
  .withMessage("Incorrect code");

const validateMessageFields = [
  body("title")
    .trim()
    .isAlpha()
    .withMessage("Must only contain letters")
    .isLength({ min: 1, max: 50 })
    .withMessage(lengthErrorMessage(1, 50)),
  body("content")
    .trim()
    .isLength({ min: 1, max: 300 })
    .withMessage(lengthErrorMessage(1, 300)),
];

module.exports = {
  signUp: validateFields(validateSignUpFields, "pages/signUp"),
  joinClub: validateFields(validateJoinClubFields, "pages/joinClub"),
  becomeAdmin: validateFields(validateBecomeAdminFields, "pages/becomeAdmin"),
  messages: validateFields(validateMessageFields, "pages/newMessage"),
  login: validateFields(
    [validatePasswordField(), validateUsernameField()],
    "pages/login",
  ),
};
