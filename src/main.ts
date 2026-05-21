import express from 'express';
import path from 'path';
import routes from './api/routes';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// CORS (опціонально)
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    next();
});

// Статичні файли з папки public
app.use(express.static(path.join(__dirname, '../public')));

// API маршрути
app.use('/', routes);

app.listen(PORT, () => {
    console.log(`Сервер запущено на http://localhost:${PORT}`);
});

export default app;