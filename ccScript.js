let dropdown=document.querySelectorAll("select");

for(let select of dropdown){
  for(country in countryList){
    let newOpt=document.createElement("option");
    newOpt.value=country;
    newOpt.innerText=country;
    if(select.name=="from" && country=="USD"){
      newOpt.selected="selected";
    }else if(select.name=="to" && country=="INR"){
      newOpt.selected="selected";
    }
    select.append(newOpt);
  }
  select.addEventListener("change",(evnt)=>{
    updateFlagImg(evnt.target);
  })
}

const updateFlagImg=(element)=>{
  let countryCode=countryList[element.value];
  let imgSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
  let img=element.parentElement.querySelector("img");
  img.src=imgSrc;
}
let msg=document.querySelector(".msg");
let btn=document.querySelector("button");
btn.addEventListener("click",async (evnt)=>{
  evnt.preventDefault();
  let amount =document.querySelector("input").value;
  let fromCountryCurrency=document.querySelector(".from-container select").value.toLowerCase();
  let toCountryCurrency=document.querySelector(".to-selector select").value.toLowerCase();
if(amount<=1 || amount==""){
  document.querySelector("input").value=1;
}
let url=`https://latest.currency-api.pages.dev/v1/currencies/${fromCountryCurrency}.json`;
let response=await fetch(url);
let data=await response.json();
console.log(data);
 msg.innerText=`${amount} ${fromCountryCurrency.toUpperCase()}=${amount*(data[fromCountryCurrency][toCountryCurrency])} ${toCountryCurrency.toUpperCase()}`
})

