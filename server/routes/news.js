import NewsAPI from "newsapi";
import express from "express";

const newsRouter = express.Router();
const newsapi = new NewsAPI(process.env.NEWS_API_KEY || '2f4b0957e40b4c6f999a1634cf9d6637');

newsRouter.get('/', async (req, res) => {
    try {
        const response = await newsapi.v2.everything({
            q: 'honda, nissan, mitsubishi, toyota, subaru, infiniti, lexus, suzuki',
            //q: 'nissan, honda',
            domains: 'speedhunters.com',
            language: 'en',
            from: '2025-04-01',
            to: '2025-04-03'
        })
        if(response.status === 'ok') {
            res.status(200).json(response);
        } else {
            res.status(500).send('Failed to fetch news');
        }
    } catch(error) {
        console.error(error)
    }
});

export default newsRouter;