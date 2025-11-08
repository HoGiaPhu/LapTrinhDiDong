const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs'); 
const jwt = require('jsonwebtoken'); 

const app = express();
const PORT = 4000;
const MONGO_URI = "mongodb://localhost:27017/flightAppDB";
const JWT_SECRET = "MY_SECRET_KEY_123";

app.use(cors()); 
app.use(express.json()); 

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] Đã nhận ${req.method} tới ${req.path}`);
  next();
});

mongoose.connect(MONGO_URI)
  .then(() => console.log('Đã kết nối thành công tới MongoDB (Local)!'))
  .catch((err) => console.error('Lỗi kết nối MongoDB:', err));

const flightSchema = new mongoose.Schema({
  airline: String,
  departureTime: String,
  departureAirport: String,
  arrivalTime: String,
  arrivalAirport: String,
  duration: String,
  stops: String,
  price: Number,
});
const Flight = mongoose.model('Flight', flightSchema);

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});
const User = mongoose.model('User', UserSchema);

const passengerSchema = new mongoose.Schema({ firstName: String, lastName: String, email: String, phone: String }, { _id: false });
const seatSchema = new mongoose.Schema({ seatNumber: String, price: Number }, { _id: false });
const bookingSchema = new mongoose.Schema({
  // Liên kết với User
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, 
  
  // Dữ liệu từ context
  from: String, to: String, departureDate: String, returnDate: String,
  adults: Number, children: Number, infants: Number, cabinClass: String,
  passenger: passengerSchema, checkedBag: String, insurance: String,
  outboundSeat: seatSchema, inboundSeat: seatSchema, totalPrice: Number,
  createdAt: { type: Date, default: Date.now }
});
const Booking = mongoose.model('Booking', bookingSchema);

const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; 
  
  if (token == null) {
    return res.sendStatus(401); 
  }
  
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.sendStatus(403);
    }
    req.userId = user.userId;
    next();
  });
};

app.get('/api/flights/search', async (req, res) => {
  try {
    const { from, to } = req.query;
    const flights = await Flight.find({ departureAirport: from, arrivalAirport: to });
    res.json(flights);
  } catch (err) { res.status(500).json({ message: 'Lỗi máy chủ' }); }
});

app.get('/api/flights/:id', async (req, res) => {
  try {
    const flight = await Flight.findById(req.params.id);
    if (!flight) {
      return res.status(404).json({ message: 'Không tìm thấy chuyến bay' });
    }
    res.json(flight);
  } catch (err) { res.status(500).json({ message: 'Lỗi máy chủ' }); }
});

app.post('/api/register', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Vui lòng nhập đủ email và mật khẩu' });
    }
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: 'Email đã tồn tại' });
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    user = new User({ email, password: hashedPassword });
    await user.save();
    console.log('Đã đăng ký User mới:', user.email);
    res.status(201).json({ message: 'Đăng ký thành công' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Lỗi máy chủ' });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Email hoặc mật khẩu không đúng' });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Email hoặc mật khẩu không đúng' });
    }
    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '1h' });
    console.log(' User đã đăng nhập:', user.email);
    res.json({ token, email: user.email });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Lỗi máy chủ' });
  }
});

app.post('/api/bookings', verifyToken, async (req, res) => {
  try {
    const bookingData = req.body;
    
    const newBooking = new Booking({
      ...bookingData,
      user: req.userId
    });
    
    await newBooking.save();
    console.log('Đã lưu Booking vào Database:', newBooking._id);
    res.status(201).json({ message: 'Booking thành công!', bookingId: newBooking._id });
  } catch (err) {
     console.error('Lỗi khi tạo booking:', err);
     res.status(500).json({ message: 'Lỗi khi tạo booking' });
  }
});

app.get('/api/my-bookings', verifyToken, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.userId })
                                  .sort({ createdAt: -1 });
    
    res.json(bookings);
  } catch (err) {
    console.error('Lỗi khi lấy booking:', err);
    res.status(500).json({ message: 'Lỗi máy chủ' });
  }
});

app.listen(PORT, () => {
  console.log(` Máy chủ API đang chạy tại http://localhost:${PORT}`);
});