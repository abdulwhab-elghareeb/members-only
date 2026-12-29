const { Router } = require("express");
const indexController = require("../controllers/indexController");
const indexRouter = Router();

indexRouter.get("/", indexController.getAllMessages);
indexRouter.get("/messages/new", indexController.addMessageGet);
indexRouter.post("/messages/new", indexController.addMessagePost);
indexRouter.get("/sign-up", indexController.signUpGet);
indexRouter.post("/sign-up", indexController.signUpPost);
indexRouter.get("/log-in", indexController.logInGet);
indexRouter.post("/log-in", indexController.logInPost);
indexRouter.get("/join-club", indexController.joinClubGet);
indexRouter.post("/join-club", indexController.joinClubPost);
indexRouter.get("/become-admin", indexController.becomeAdminGet);
indexRouter.post("/become-admin", indexController.becomeAdminPost);

module.exports = indexRouter;
