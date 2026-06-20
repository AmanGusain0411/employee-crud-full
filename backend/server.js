const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/employees', async (req, res) => {
    const result = await pool.query(
        'SELECT * FROM employees ORDER BY id'
    );
    res.json(result.rows);
});

app.get('/employees/:id', async (req, res) => {
const result = await pool.query(
        'SELECT * FROM employees WHERE id=$1',
        [req.params.id]
    );

    res.json(result.rows[0]);
});


app.post('/employees', async (req, res) => {

    const { name, email, department } = req.body;

    const result = await pool.query(
        'INSERT INTO employees(name,email,department) VALUES($1,$2,$3) RETURNING *',
        [name, email, department]
    );

    res.json(result.rows[0]);
});


app.put('/employees/:id', async (req, res) => {

    const { name, email, department } = req.body;

    await pool.query(
        'UPDATE employees SET name=$1,email=$2,department=$3 WHERE id=$4',
        [name, email, department, req.params.id]
    );

    res.send('Updated');
});


app.delete('/employees/:id', async (req, res) => {

    await pool.query(
        'DELETE FROM employees WHERE id=$1',
        [req.params.id]
    );

    res.send('Deleted');
});

app.listen(5000, () => {
    console.log('Server Running on Port 5000');
});
