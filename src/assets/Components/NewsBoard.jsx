import React, { useEffect, useState } from 'react'
import NewsItem from './NewsItem'

function NewsBoard({category}) {
    const [news, setnews] = useState([]);

    useEffect(() => {
        fetch(`https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=5d1f2d09d4cb41cdaf7534298dd3cfb0`)
            .then((res) => res.json())
            .then((data) => setnews(data.articles))
            .catch((err) => console.log(err));
    }, [category])

    return (
        <div>
            <h2 className='text-center'>
                LATEST <span className='badge bg-danger'>NEWS</span>
            </h2>

            <div className='d-flex flex-wrap gap-3 justify-content-center'>
                {news.map((item, index) => (
                    <NewsItem
                        key={index}
                        title={item.title}
                        description={item.description}
                        src={item.urlToImage}
                        url={item.url}
                    />
                ))}
            </div>
        </div>
    )
}

export default NewsBoard
