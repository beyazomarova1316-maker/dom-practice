const header = document.createElement("header");
document.body.prepend(header);

const container = document.createElement("div");
container.className = "conatiner";

header.append(container);


const nav = document.createElement("nav");
const logo = document.createElement("a");
logo.textContent = "whitespace";
logo.className = "logo";


const logoImg = document.createElement("img");
logoImg.src = "https://cdn-icons-png.magnific.com/256/4717/4717464.png?semt=ais_white_label";
logo.prepend(logoImg);
 

container.append(nav);

const links = [
    {text:"Products", link: "#products"},
    {text:"Resources", link: "#resources"},
    {text:"Solution", link: "#solution"},
    {text:"Pricing", link: "#pricing"},
    
];

 const linksGroup = document.createElement("div");
 linksGroup.className = "linksGroup";

 links.forEach((elm) => {
    const a = document.createElement("a");
    a.textContent = elm.text;
    a.href = elm.link;
    linksGroup.appendChild(a);

 });




 const btnsGroup = document.createElement("div");
 btnsGroup.className = "btnsGroup";

 const btns =[
    {text:"Login", link: "#login" , class: "login "},
    {text:"Try Whitespace free", link: "#try ", class: " try "},
 ];


 btns.forEach((elm) => {
    const a = document.createElement("a");
    a.textContent = elm.text;
    a.href = elm.link;
    a.className = elm.class;
    btnsGroup.append(a);

 });
nav.append(logo, linksGroup, btnsGroup);


