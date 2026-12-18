function switchOff() {

    document.getElementById("bulbImg").src = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/bulb-go-off-img.png";
    document.getElementById("catImg").src = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/cat-eyes-img.png";

    document.getElementById("switchStatus").textContent = "Switched Off";
    document.getElementById("switchOn").style.backgroundColor = "#656764ff";
    document.getElementById("switchOff").style.backgroundColor = "#ff152a";

}

function switchOn() {

    document.getElementById("bulbImg").src = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/bulb-go-on-img.png";
    document.getElementById("catImg").src = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/cat-img.png";

    document.getElementById("switchStatus").textContent = "Switched On";
    document.getElementById("switchOn").style.backgroundColor = "#70ff15";
    document.getElementById("switchOff").style.backgroundColor = "#716e6eff";

}