import news from "../newsimg.jpg";
function NewsItem({title,description,src,url}) {
  return (
    <div className="card bg-dark text-light mb-3 d-inline-block  " style={{width:"345px"}}>
  <img src={src ? src : news} className="card-img-top" alt="news" />
  <div className="card-body">
    <h5 className="card-title">{title}</h5>
    <p className="card-text">{description}</p>
    <a href={url} className="btn btn-primary">Read More</a>
  </div>
</div>
  )
}

export default NewsItem