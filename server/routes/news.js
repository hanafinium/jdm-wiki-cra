import NewsAPI from "newsapi";
import express from "express";

const newsRouter = express.Router();
const newsapi = new NewsAPI(process.env.NEWS_API_KEY || '2f4b0957e40b4c6f999a1634cf9d6637');
const today = new Date().toISOString().split('T')[0];
const lastWeek = new Date();
lastWeek.setDate(lastWeek.getDate() - 7);
const lastWeekDate = lastWeek.toISOString().split('T')[0];

newsRouter.get('/', async (req, res) => {
    try {
        const response = await newsapi.v2.everything({
            q: 'toyota',
            //q: 'nissan, honda',
            language: 'en',
            from: lastWeekDate,
            to: today,
            pageSize: 5,
            sortBy: 'publishedAt'
        })
        if (response.status === 'ok') {
            res.status(200).json(response);
        } else {
            res.status(500).send('Failed to fetch news');
        }
    } catch (error) {
        console.error(error)
    }
});

export default newsRouter;