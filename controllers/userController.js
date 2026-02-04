import userModel from "../models/userModel.js";
import { generateToken } from "../utils/generateToke.js";

const createUser = async (req, res) => {
  try {
    const { name, email, password, confirmPassword, birthday } = req.body;
    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Shifreler eyni deyil" });
    }
    const userExist = await userModel.findOne({ email: email.toLowerCase() });

    if (userExist) {
      return res.status(400).json({ message: "user artiq movcuddur" });
    }

    // await userModel.create({
    //     name: name,
    //     email: email,
    //     password: password,
    //     birthday: birthday
    // })

    // res.json('user yaradildi')
    
    const user = await userModel.create({
      name,
      email: email.toLowerCase(),
      password,
      birthday,
    });

    generateToken(res, user._id);
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email: email.toLowerCase() });

    if (user && (await user.passwordControl(password))) {
      generateToken(res, user._id);
      // res.json('hesaba girish edildi') bunu yazmaq yerine
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        birthday: user.birthday
      });
    } else {
      res.status(401).json({ message: "email ve ya parol sehvdir" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const logoutUser = async (req, res) => {
  res.cookie("jwt", "", {
    httpOnly: true,
    expires: new Date(0),
  });

  res.json({ message: "cixish edildi" });
};

const getUser = async (req, res) => {
  if (req.user) {
    res.json({
      name: req.user.name,
      email: req.user.email,
      birthday: req.user.birthday,
    });
  } else {
    res.status(401).json({ message: "yoxdur" });
  }
};

export { createUser, loginUser, logoutUser, getUser };