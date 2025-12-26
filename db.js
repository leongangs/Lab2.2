const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '12345678',
    database: 'student_db',
    port: 3306
});

db.connect(err => {
    if (err) {
        console.error('❌ MySQL connect error:', err.message);
        return;
    }
    console.log('✅ MySQL connected');
});

module.exports = db;
