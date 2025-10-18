let body = document.querySelector("body");
body.style.maxWidth = "100vw";


// this is the code for bottom creating navbar
let nav = document.createElement("nav");
nav.style.position = "sticky";
nav.style.width = "100%";
nav.style.height = "70px";
nav.style.top = "0px";
body.appendChild(nav);
body.style.fontFamily = "'Ubuntu' , sans-serif";

let ul = document.createElement("ul");

for (let i = 0 ; i<3 ; i++){

    let li = document.createElement("li");
    ul.appendChild(li);
}

nav.appendChild(ul);

let listitem = document.querySelectorAll("nav li");

listitem[0].innerHTML = "<span>Spotify</span>";
listitem[1].innerHTML = "Home";
listitem[2].innerHTML = "About";

let img1 = document.createElement("img");
img1.src = "logo.png"
img1.style.height = "40px";
img1.style.width = "40px";

listitem[0].prepend(img1);
listitem[0].style.display = "flex";
listitem[0].style.alignItems = "center";
listitem[0].style.margin = "0 10px";
listitem[1].style.margin = "0 10px";
listitem[0].children[1].style.fontSize = "22px";

for(let i=0 ; i<listitem.length ; i++){
    listitem[i].style.listStyleType = "none"
}

document.body.style.margin = "0px";
document.body.style.padding = "0";
document.body.style.boxSizing = "boder-box";

nav.style.backgroundColor = "black";
nav.maxWidth = "100vw";
nav.style.color = "white";
ul.style.display = "flex";
ul.style.alignItems = "center";
ul.style.margin = "0px";
ul.style.padding = "0px";
ul.style.fontWeight = "bolder";
ul.style.padding = "10px";
ul.children[0].style.gap = "10px";

console.log(nav);






// this is the code for creating the mid body of the webpage 

let container = document.createElement("div");
container.classList.add("container");

container.style.width = "80%";
container.style.height = "80%";
container.style.margin = "0 auto";
container.style.marginTop = "100px"
container.style.backgroundColor = "black";
container.style.borderRadius = "20px";
container.style.backgroundImage = "url('bg.jpg')";

let songlist = document.createElement("div");
songlist.classList.add("songlist");
songlist.style.width = "70%";
songlist.style.margin = "0 auto";
songlist.style.marginTop = "50px";
songlist.style.display = "flex";
songlist.style.alignItems = "center";
songlist.style.justifyContent = "center";

container.appendChild(songlist);

let h1 = document.createElement("h1");
h1.innerHTML = "Best of NCS-NO copyright sound";
h1.style.color = "white";
songlist.appendChild(h1);

let songitemscontainer = document.createElement("div");
songitemscontainer.classList.add("songitemscontainer");


songitemscontainer.style.width = "80%";
songitemscontainer.style.margin = "20px auto";
songitemscontainer.style.borderRadius = "40px";
songitemscontainer.style.overflow = "hidden";
songitemscontainer.style.padding = "10px";
songitemscontainer.style.display = "flex";
songitemscontainer.style.flexDirection = "column";
songitemscontainer.style.gap = "20px";
container.appendChild(songitemscontainer);


for (var i=1 ; i<9 ; i++){

    let songitem = document.createElement("div");
    songitem.classList.add("songItem");
    
    songitem.style.width = "50%";
    songitem.style.display = "flex";
    songitem.style.alignItems = "center";
    songitem.style.justifyContent = "space-between"
    songitem.style.borderRadius = "20px";
    songitem.style.backgroundColor = "white";
    
    let img2 = document.createElement("img");
    img2.src = "/covers/10.jpg";
    let span1 = document.createElement("span");
    span1.innerHTML = "Let me Love you";
    span1.style.fontFamily = "'Ubuntu' , sans-serif";
    span1.style.fontWeight = "bold";
    img2.style.height = "40px";
    img2.style.width = "40px";
    img2.style.borderRadius = "20px";
    img2.style.margin = "10px";

    let span2 = document.createElement("span");
    span2.classList.add("songlistplay");
    span2.style.marginRight = "20px";
    
    let s2ins = document.createElement("span");
    s2ins.classList.add("timesstamp");
    s2ins.innerHTML = "5:34";
    s2ins.color = "red";
    span2.appendChild(s2ins);
    console.log(span2);
    
    let s2ini = document.createElement("i");
    s2ini.classList.add("far","fa-play-circle");
    s2ini.style.marginLeft = "5px";
    s2ins.appendChild(s2ini);
    
    songitem.appendChild(img2);
    songitem.appendChild(span1);
    songitem.appendChild(span2);
    songitemscontainer.appendChild(songitem);
}

document.body.appendChild(container);
console.log(container);





// this is the code for creating the music player section

let outerdiv = document.createElement("div");
outerdiv.classList.add("bottom");
outerdiv.style.backgroundColor = "black";
outerdiv.style.height = "100px";
outerdiv.style.position = "sticky";
outerdiv.style.bottom = "0px";
document.body.appendChild(outerdiv);
outerdiv.style.display = "flex";
outerdiv.style.flexDirection = "column";
outerdiv.style.alignItems = "center";
outerdiv.style.justifyContent = "space-around";

let input1 = document.createElement("input");
input1.type = "range";
input1.name = "range";
input1.id = "myProgressBar";
input1.value = "0";
input1.min = "0";
input1.max = "100";
input1.style.width = "80%";

outerdiv.appendChild(input1);

let innerdiv1 = document.createElement("div");
let innerdiv2 = document.createElement("div");

innerdiv1.classList.add("icons");
innerdiv2.classList.add("songInfo");

outerdiv.appendChild(innerdiv1);
outerdiv.appendChild(innerdiv2);

let divs1 = document.querySelector(".icons");

divs1.style.color = "white";
console.log(divs1);

for (let i=0 ; i<3 ; i++){
    let ds1ini = document.createElement("i");
    ds1ini.classList.add("fa-solid","fa-3x");
    divs1.appendChild(ds1ini);
}

divs1.children[0].classList.add("fa-step-backward");
divs1.children[1].classList.add("fa-play-circle");
divs1.children[1].id = "masterPlay";
divs1.children[2].classList.add("fa-step-forward");

let img2 = document.createElement("img");
img2.src = "playing.gif";
img2.id = "gif";

img2.style.width = "120px";
img2.style.height = "20px";
img2.style.marginRight = "20px";

let divs2 = document.querySelector(".songInfo");
divs2.appendChild(img2);
divs2.style.position = "absolute";
divs2.style.bottom = "20px";
divs2.style.left = "100px";

let spantext = document.createElement("span");
spantext.innerHTML = "Let-Me-Love-You"
spantext.style.color = "white";

divs2.appendChild(spantext);
