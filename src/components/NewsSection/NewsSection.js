import React, {useState, useEffect} from 'react';

function NewsSection() {
const [news, setNews] = useState([]);

useEffect(()=> {
    const fetchNews = async() => {
        try {
            const response = await fetch('/api/news/', {
                method: "GET",
                headers: { "Content-Type": "application/json" },
              })
            if(!response.ok) {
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


return(
    <div> 
        <h3>News Articles:</h3>
        {news.map((article, index) => {
            return (
                <div key={index}>
                    <p>{article.title}</p>
                    <p>{article.description}</p>
                    <a href={article.url} target='_blank' rel='noreferrer'>full article</a>
                </div>
            )
        })}
    </div>
)
}

export default NewsSection;