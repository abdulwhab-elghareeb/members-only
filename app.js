const express = require("express");
const path = require("node:path");
const pool = require("./db/pool");
const session = require("express-session");
const pgSession = require("connect-pg-simple")(session);
const indexRouter = require("./routes/indexRouter");
const checkAuthenticated = require("./middlewares/validation/auth/checkAuthenticated");

const app = express();
const PORT = process.env.PORT || 3000;

// For express to know that the app is setting behind a proxy (Deploying on Render ¯\_(ツ)_/¯)
app.set("trust proxy", 1);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");
app.use(
  session({
    store: new pgSession({
      pool: pool,
      createTableIfMissing: true,
    }),
    resave: false,
    saveUninitialized: false,
    secret: process.env.SESSION_SECRET,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 2 * 24 * 60 * 60 * 1000,
    },
  }),
);
app.use(checkAuthenticated);
app.use((req, res, next) => {
  res.locals.person = req.person;
  next();
});

app.use("/", indexRouter);

app.use((err, req, res, next) => {
  console.error(err);
  res
    .status(err.statusCode || 500)
    .render("./pages/error", { title: err.name, errorMessage: err.message });
});

app.listen(PORT, (err) => {
  if (err) throw err;
  console.log(`Server is listening on port ${PORT}`);
});
