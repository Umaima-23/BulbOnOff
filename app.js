var bulb=document.getElementById('bulb')
function btn() {
 if(bulb.src.includes("bulb-off.jpg")){
    bulb.src="./images/bulb-on.jpg"
 }else{
    bulb.src="./images/bulb-off.jpg"
 }
}