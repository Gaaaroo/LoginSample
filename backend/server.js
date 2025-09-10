const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const { User } = require("./models");

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ where: { email, password } });
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }
  res.json({
    message: "Login success",
    user: { id: user.id, email: user.email },
  });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
