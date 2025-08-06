
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const visitorsRouter = require('./route/visitors');
const authRouter = require('./route/auth'); 
const usersRouter = require('./route/users')
const branchesRouter = require('./route/branches')
const { initializeDatabase } = require('./models');
// const cron = require('node-cron');
const ejs=require('ejs');
const app = express();

app.use(cors());

app.set('views', 'views');
app.engine('html', ejs.renderFile);
app.set('view engine', 'ejs');

// Log all requests to /visitorslog/logadmin
app.use('/visitorslog/logadmin', (req, res, next) => {
  console.log('STATIC LOGADMIN:', req.method, req.url);
  next();
});

// Serve static files for logadmin
app.use('/visitorslog/logadmin', express.static('assets/visitorslog/logadmin'));

// Serve static files for logbook (if needed)
app.use('/visitorslog/logbook', express.static('assets/visitorslog/logbook'));

app.use(bodyParser.json({ limit: '10mb' })); 
app.use(bodyParser.urlencoded({ limit: '10mb', extended: true }));
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

app.get('/visitorslog/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/visitorslog/visitors', visitorsRouter);
app.use('/visitorslog/auth', authRouter); 
app.use('/visitorslog/users', usersRouter)
app.use('/visitorslog/fnb_branches', branchesRouter );

app.get('/visitorslog/logadmin', function (req, res) {
  res.render("logadmin-index.html");
});
// app.use((req, res) => {
//   console.log(`Route not found: ${req.method} ${req.url}`);
//   res.status(404).json({ error: 'Route not found' });
// });

app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    error: 'Server error',
    message: err.message
  });
});



const PORT = 5001;

const startServer = async () => {
  try {
    await initializeDatabase();
    
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
      console.log(`Health check available at: http://localhost:${PORT}/visitorslog//health`);
      console.log(`Auth endpoints available at: http://localhost:${PORT}/visitorslog/auth/login`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();