require('dotenv').config();
const path = require('path');
const fs = require('fs');
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST || '0.0.0.0';
const rawMongoUri = (process.env.MONGODB_URI || '').trim().replace(/^["']|["']$/g, '');
const connectionString = /^mongodb(\+srv)?:\/\//.test(rawMongoUri)
  ? rawMongoUri
  : "mongodb+srv://sarandatabase:saran%40143@mycluster.zm3yrdt.mongodb.net/demo?retryWrites=true&w=majority&appName=MyCluster";
const app = express();

// Trust reverse proxy headers (Nginx / HTTPS)
app.set('trust proxy', 1);

// Enable CORS
app.use(cors());
app.use(express.json())
app.use(express.urlencoded({ extended: false }))
// Models
const Contact = require('./models/Contact.model');
// const CourseList = require('./models/CourseList.model');


// Routers

const contactRouter = require('./routes/Contact.router')

const courseDetailsRouter = require('./routes/CourseDetails.router')
const userRouter = require('./routes/User.router')
const paymentRouter = require('./routes/Payment.router')
const calenderRouter = require('./routes/Calender.router')
const testRouter = require('./routes/Test.router');
const questionRouter = require('./routes/Question.router');
const UploadDriveRouter = require('./routes/UploadToDrive.router')
const UploadVimeoRouter = require('./routes/UploadToVimeo.router')
const CompleteVideo = require('./routes/CompletedVideo.router')

// app.use(bodyParser.json)

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', env: process.env.NODE_ENV || 'development' });
});

app.use('/api/contact', contactRouter)

app.use('/api/courseDetail', courseDetailsRouter)
app.use('/api/user', userRouter)
app.use('/api/payment', paymentRouter)
app.use('/api/calender', calenderRouter)
app.use('/api/tests', testRouter);
app.use('/api/question', questionRouter);
app.use('/api/uploadtodrive', UploadDriveRouter);
app.use('/api/uploadtovimeo', UploadVimeoRouter);
app.use('/api/completevideo', CompleteVideo);

// Return JSON 404 for unknown API routes before frontend fallback
app.use('/api', (req, res) => {
  res.status(404).json({ success: false, message: `API route not found: ${req.originalUrl}` });
});

if (process.env.NODE_ENV === 'production') {
  const frontendBuildPath = path.resolve(__dirname, '../frontend/build');
  const indexHtmlPath = path.resolve(frontendBuildPath, 'index.html');

  if (!fs.existsSync(indexHtmlPath)) {
    console.warn(`Warning: Frontend build not found at ${indexHtmlPath}. Run "npm run build" first.`);
  } else {
    app.use(express.static(frontendBuildPath));

    app.use('/static', (req, res) => {
      res.status(404).send('Static asset not found');
    });

    app.get('*', (req, res) => {
      if (path.extname(req.path)) {
        return res.status(404).send('Asset not found');
      }
      return res.sendFile(indexHtmlPath);
    });
  }
} else {
  // Root route in development
  app.get('/', (req, res) => {
    res.send('Welcome to the API!');
  });
}

// Db connection
mongoose.connect(connectionString, {})
  .then(() => {
    app.listen(PORT, HOST, () => {
      console.log(`Db connected - Listening on ${HOST}:${PORT} (${process.env.NODE_ENV || 'development'})`);
    });
  })
  .catch((e) => {
    console.error('MongoDB connection error:', e);
    process.exit(1);
  });
