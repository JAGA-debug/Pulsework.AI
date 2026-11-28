function Card(props){
    return(
        <>
        <div className="box">
            
            <img src={props.image} alt="" class = "cards" />
            <h3>{props.description}</h3>
            <h2>{props.price}</h2>
            
            
        </div>
        </>
    )
}
export default Card;
