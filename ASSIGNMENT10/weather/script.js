async function getWeather(){

    let city = document.getElementById("city").value;

    let url = `https://wttr.in/${city}?format=j1`;

    document.getElementById("loading").innerText = "Loading...";
    document.getElementById("error").innerText = "";
    document.getElementById("result").innerHTML = "";

    try{
        let response = await fetch(url);

        if(!response.ok){
            throw new Error("City not found");
        }

        let data = await response.json();

        document.getElementById("loading").innerText = "";

        let temp = data.current_condition[0].temp_C;
        let weather = data.current_condition[0].weatherDesc[0].value;

        document.getElementById("result").innerHTML = `
            <h3>${city}</h3>
            <p>Temperature: ${temp} °C</p>
            <p>Weather: ${weather}</p>
        `;

    }
    catch(error){
        document.getElementById("loading").innerText = "";
        document.getElementById("error").innerText = "Error fetching data";
    }
}