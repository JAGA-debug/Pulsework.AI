import Card from "./Card";
function Mobiles(){
    return(
        <>
         <h1>Mobiles</h1>
        <div className="mobile">
        <Card name="iphone" image="https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-duo-witb-star-white-202609_FMT_WHH?wid=688&hei=744&fmt=jpeg&qlt=90&.v=UXRzMmJCVFBRbmt6ckpmVFpkSGV6eEtyVERMOFdiWWk0VWhrQzkzZjY1eS9yd2xEK3NmZ0hESDl0Ny9qQ0JkVHM2dldETnFhMG5PaUx3dEUvSEQyWjFKM1Q5eVhMMytSb1pTa0R5OWk3VjFWZVVDWDEwR2dwMitGTkRzT00raGY" price="₹300000"/>
        <Card name="samsung" image="https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTtb-QnzqRoP1h0SgwWr1H6nQnmzn5LXe9gWOQMd_4hPJUBUlnQrnLIQlDlhmPRUrJ0qVmiqVfP3ACsi1_mo_tTqbJJ39dbaW9WN3F-caV308lQg4T-dC_YZNEvg7j_Ze4t6MnTnuly3UU&usqp=CAc" price="₹100000"/>
        <Card name="vivo" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQE_lFZQHJ4GC6bIwcoZ-Na7BX-K8pzWEtu7E6oDwIrdw&s" price="₹50000"/>
        <Card name="Nothing" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKpKJS6o8N_sb_qcvj-oItu3fiZGCNIOAZ_JqtGYW91A&s" price="₹25000"/>
        </div> 
        </>
    )
    
}
export default Mobiles;