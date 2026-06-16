const app = require('./app');
const { getDb } = require('./db');

getDb();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
