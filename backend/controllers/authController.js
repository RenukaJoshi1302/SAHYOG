const User = require('../models/User');
const { generateToken } = require('../middleware/auth');

const register = async (req, res) => {
  try {
    const { name, email, password, phone, village, district, farmSize, primaryCrops } = req.body;
    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    const user = await User.create({
      name, email, password, phone, village, district,
      farmSize, primaryCrops: primaryCrops || []
    });

    const token = generateToken(user._id);
    res.status(201).json({
      message: 'Registration successful',
      token,
      user: {
        _id: user._id, name: user.name, email: user.email,
        phone: user.phone, village: user.village, district: user.district,
        farmSize: user.farmSize, primaryCrops: user.primaryCrops, role: user.role
      }
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    user.lastLogin = new Date();
    await user.save({ validateBeforeSave: false });

    const token = generateToken(user._id);
    res.json({
      message: 'Login successful',
      token,
      user: {
        _id: user._id, name: user.name, email: user.email,
        phone: user.phone, village: user.village, district: user.district,
        farmSize: user.farmSize, primaryCrops: user.primaryCrops, role: user.role,
        totalAnalyses: user.totalAnalyses, totalChats: user.totalChats
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    res.json({ user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { name, phone, village, district, farmSize, primaryCrops } = req.body;
    
    // Filter undefined values
    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (phone !== undefined) updateData.phone = phone;
    if (village !== undefined) updateData.village = village;
    if (district !== undefined) updateData.district = district;
    if (farmSize !== undefined) updateData.farmSize = farmSize;
    if (primaryCrops !== undefined) updateData.primaryCrops = primaryCrops;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      updateData,
      { new: true, runValidators: true }
    );
    res.json({ message: 'Profile updated', user });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = { register, login, getProfile, updateProfile };
