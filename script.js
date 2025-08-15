const budget=document.getElementById("budget");
const productName=document.getElementById("productName");
const productCost=document.getElementById("productCost");

const bud=document.getElementById("bud");
const exp=document.getElementById("exp");
const bal=document.getElementById("bal");

const set=document.getElementById("set");
const check=document.getElementById("check");
let expenses=0;
const result=document.querySelector(".result")

function update(value){
    let totalAmount=value;
    bud.innerText=`${totalAmount}`;
    bal.innerText=`${totalAmount}`;
}

function createNewExpense(el1,el2){
    let card=document.createElement("div");
    let name=document.createElement("p");
    let price=document.createElement("p");

    expenses+=Number(el2);
    exp.innerText=+expenses;

    bal.innerText-=el2;

    let editting=document.createElement("i");
    let deleting=document.createElement("i");
    editting.className="fa-solid fa-pen-to-square";
    editting.style.color="#4e8ee0"
    deleting.style.color="#4e8ee0"
    deleting.className="fa-solid fa-trash";

    name.classList.add("expense-name");
    price.classList.add("expense-price")
    card.classList.add("output")

    name.innerText=el1;
    price.innerText=`$${el2}`;

    editting.addEventListener("click",()=>{
        let bool=confirm("Do you want change it?");
        if(bool){
            let newName=prompt("Type new name for a product",el1);
            let newPrice=prompt("Type new price for a product",el2);

            console.log(newPrice,newName)

            name.innerText=newName;
            price.innerText=`$${newPrice}`;
        }
        else{
            alert("Edit canceled");
        }
    })
    deleting.addEventListener("click",()=>{
        result.removeChild(card);
    })

    card.appendChild(name);
    card.appendChild(price)
    card.appendChild(editting);
    card.appendChild(deleting);
    result.appendChild(card);
}
set.addEventListener("click",()=>{
    update(budget.value);
})
check.addEventListener("click",()=>{
    createNewExpense(productName.value,productCost.value);
})