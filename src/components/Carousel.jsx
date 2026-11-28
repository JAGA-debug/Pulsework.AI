import { useEffect } from "react";

function Carousel(){
    useEffect(() => {
        let ml = 0;
        const sunny = document.getElementById("parent");

        const interval = setInterval(() => {
            if (ml > 400) {
                sunny.style.transition = "0s";
                sunny.style.marginLeft = "0%";
                ml = 100;
            } else {
                sunny.style.transition = "2s";
                sunny.style.marginLeft = -ml + "%";
                ml += 100;
            }
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    return (
        <>
            <div id="craouselparent">
                <div className="frame" id="parent">
                    <img src="https://rukminim2.flixcart.com/fk-p-flap/3200/1560/image/ed912345d5615144.png?q=60" alt="" />
                    <img src="https://rukminim2.flixcart.com/fk-p-flap/3200/1560/image/235299014d7f9ea6.png?q=60" alt="" />
                    <img src="https://rukminim2.flixcart.com/fk-p-flap/3200/1560/image/fcc0f3fc88faaa38.png?q=60" alt="" />
                    <img src="https://rukminim2.flixcart.com/fk-p-flap/3200/1560/image/20d43a785cbd07d7.png?q=60" alt="" />
                    <img src="https://rukminim2.flixcart.com/fk-p-flap/3200/1560/image/ed912345d5615144.png?q=60" alt="" />

                </div>
            </div>
        </>
    )
}
export default Carousel;
