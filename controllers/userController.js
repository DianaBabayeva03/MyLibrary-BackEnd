import userModel from "../models/userModel.js";
import { generateToken } from "../utils/generateToke.js";
import bcrypt from "bcryptjs";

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
        birthday: user.birthday,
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

const updatePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: "Hər iki sahə doldurulmalıdır!" });
    }

    // İstifadəçini tap
    const user = await userModel.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: "İstifadəçi tapılmadı" });
    }

    // Cari şifrəni yoxla
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Cari şifrə səhvdir" });
    }

    user.password = newPassword;
    
    await user.save();

    res.status(200).json({ message: "Şifrə uğurla dəyişdirildi" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server xətası baş verdi" });
  }
};

const updateProfile = async (req, res) => {
  try {
    const userId = req.user._id; // middleware ilə verify olunmuş user
    const { name, email, birthday, avatar } = req.body;

    const user = await userModel.findById(userId);
    if (!user) return res.status(404).json({ message: "İstifadəçi tapılmadı" });

    user.name = name || user.name;
    user.email = email || user.email;
    user.birthday = birthday || user.birthday;
    // user.avatar = avatar || user.avatar;

    // if (req.file) {
    //   user.avatar = `/uploads/${req.file.filename}`;
    // }
    if (req.file) {
      user.avatar = req.file.path;
    }
    await user.save();

    res.status(200).json({ message: "Profil yeniləndi", user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Xəta baş verdi" });
  }
};

export {
  createUser,
  loginUser,
  logoutUser,
  getUser,
  updatePassword,
  updateProfile,
};
