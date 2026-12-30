const { validationResult } = require("express-validator");
module.exports = function validateFields(validationChain, viewPath) {
  return [
    validationChain,
    async (req, res, next) => {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).render(viewPath, {
          errors: errors.array(),
          formData: req.body,
        });
      }
      next();
    },
  ];
};
