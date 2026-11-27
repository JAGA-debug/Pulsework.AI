import Card from "./Card";
function Watches(){
    return(
        <>
         <h1>Watches</h1>
        <div className="watch">
        <Card name="casio" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_GlRwTFYgomoGKUghz1S2CMuWdYXbSDGOz4YN1MDjCw&s=10" price="₹5000"/>
        <Card name="timex" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1kgamhr4dS42Jnjf3bn3TZIqR4E8i_tcqxD2wNu4KbA&s=10" price="₹6000"/>
        <Card name="fastrack" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSy6bhq8ZLqwrnmAEj0FoEiQ3hnIn6P-cXoX6zhIdLSQ&s=10" price="₹15000"/>
        </div> 
        </>
    )
    
}
export default Watches;