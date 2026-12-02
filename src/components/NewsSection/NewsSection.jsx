import { useState, useEffect } from 'react';
import { ExternalLink } from 'lucide-react';

function NewsSection() {
    const [news, setNews] = useState([]);

    useEffect(() => {
        const fetchNews = async () => {
            try {
                const response = await fetch('/api/news/', {
                    method: "GET",
                    headers: { "Content-Type": "application/json" },
                })
                if (!response.ok) {
                    console.error("could not fetch news")
                }
                const newsData = await response.json();
                setNews(newsData.articles);
            } catch (error) {
                console.error(error);
            }
        }
        fetchNews();
    }, [])


    return (
        <div>
            <h3 style={{
                borderBottom: "2px solid var(--color-accent)",
                paddingBottom: "0.5rem",
                display: "inline-block",
                marginBottom: "1.5rem"
            }}>News Articles</h3>
            {news.map((article, index) => {
                return (
                    <div key={index} style={{ borderBottom: "1px solid var(--color-border)", padding: "1rem", marginBottom: "1rem" }}>
                        <h5>{article.title}</h5>
                        <p>{article.description}</p>
                        <a href={article.url} target='_blank' rel='noreferrer'>full article <ExternalLink size={14} /></a>
                    </div>
                )
            })}
        </div>
    )
}

export default NewsSection;