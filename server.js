const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

// set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// serve static files
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.render('index');
});

app.post('/submit', (req, res) => {
  const { name, email, message } = req.body;

  // simple server-side validation
  if (!name || !email) {
    return res.send('❌ Name and Email are required!');
  }

  // temporary storage (you could use DB here)
  console.log('Form Data:', req.body);

  res.send(`<h2>✅ Thanks, ${name}! Your form has been submitted.</h2>`);
});

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
