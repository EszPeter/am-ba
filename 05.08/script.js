function ErtekMutatoValt(){
    let ertek = document.getElementById("csuszka").value;
    document.getElementById("ertekmutato").innerHTML=ertek
}

function DivGeneralas(){
    let div= document.getElementById("nagydiv");
    let ertek=document.getElementById("csuszka").value;

    div.innerHTML="";

    for (let index = 0; index < ertek; index++) {
        
        let sor=document.createElement("div");
        sor.classList.add("sor")
        for (let index = 0; index < ertek; index++) {
            
            let block=document.createElement("div")
            block.classList.add("cella")
            let att=document.createAttribute("onclick")
            att.value="JelLerak(this)"
            block.setAttributeNode(att)
            sor.appendChild(block)
            
        }
        div.appendChild(sor)
    }
}

function JelLerak(cella){
    x=document.getElementById("x").checked;
    o=document.getElementById("o").checked;

    let kep = document.createElement("img");
    if(cella.innerHTML==""){
        if (x) {
            kep.src = "6372150.png";
            cella.appendChild(kep);

        } else if (o) {
            kep.src = "circle_PNG63.png";
            cella.appendChild(kep);
        }
    }
}