import './css/carder.css';
const Card = (prop)=>{
    return(
        <a href="#"><div className="card">
            <img alt="Tiger-pic" src="https://static.vecteezy.com/system/resources/thumbnails/036/324/708/small/ai-generated-picture-of-a-tiger-walking-in-the-forest-photo.jpg"></img>
            <h2 className="name">{prop.name}</h2>
            <p  className="description">{prop.description}</p>
            <p >Employee : {prop.isEmployee? "Yes":"No"}</p>
        </div></a>
    );
};
export default Card;