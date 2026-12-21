const cityInput=document.getElementById("city-input");
const searchBtn=document.getElementById("search-btn");
const cityName=document.getElementById("city-name");
const temprature=document.getElementById("city-name");
const description=document.getElementById("description");


searchBtn.addEventListener("click",async function(){
    const city=cityInput.value.trim();


    if(city===""){
        return;
    }

    try{
        const response=await fetch(`https://wttr.in/${city}?format=j1`);
        const data=await response.json();
        console.log(data);

        const current=data.current_condition[0];
        console.log(current);

        cityName.textContent=city;
        temprature.textContent=`${current.temp_C}°C`;
        description.textContent=current.weatherDesc[0].value;
    }catch(error){
        cityName.textContent="Error loading weather";
        console.log(error);
    }
});


