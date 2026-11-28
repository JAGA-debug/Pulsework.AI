import Card from "./card";

function Mobiles(){
    return(
        <>
        <h1>Mobiles</h1>
            <div className="container">
                <Card name = "iphone" image = "https://imgs.search.brave.com/fulGxG5YlQjcQLH-NILhoTTOt4hm8Kf-ecrqLuLjlHQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/YXBwbGUuY29tL3Yv/aXBob25lLTE4LXBy/by9lL2ltYWdlcy9v/dmVydmlldy9wcm9k/dWN0LXZpZXdlci9j/b2xvcl9idXJndW5k/eV9fZjk1aXQ3YTZk/bnlxX2xhcmdlLmpw/Zw" price = "price: 1000000" description = "iphone 1 pro max 512gb RAM"/>
                <Card name = "motorola" image ="https://imgs.search.brave.com/E8gJY948LrqR7BOc7eIRkAAqNiKV_g0U1B-LBEtU60U/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tb3Rv/cm9sYWluLnZ0ZXhh/c3NldHMuY29tL2Fy/cXVpdm9zL2lkcy8x/NjIxNDUtODAwLWF1/dG8_d2lkdGg9ODAw/JmhlaWdodD1hdXRv/JmFzcGVjdD10cnVl" price = "price: 20000" description = "motorola g85 12gb RAM 256gb ROM"/>
                <Card name = "Samsung" image = "https://imgs.search.brave.com/KGeVhTlXHFZl5-E8zMtqOYHCcFsjhPqAqUTnNsQfxNM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuc2Ftc3VuZy5j/b20vaXMvaW1hZ2Uv/c2Ftc3VuZy9wNnBp/bS9pbi9zMjYwMi9n/YWxsZXJ5L2luLWdh/bGF4eS1zMjYtczk0/Mi1zbS1zOTQyYnp2/cWlucy10aHVtYi01/NTA4ODM4NzM_JDMx/MF9OX1BORyQ" price = "price: 40000" description = "Samsung s25se 12gb RAM 512gb ROM"/>
            </div>
        </>
    )
}
export default Mobiles;
