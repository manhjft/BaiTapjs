    
    function searcWeather(){
        if(even.Keycode==13){
            

        var ip =document.getElementById("city");
        var city = ip.Value;
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=09a71427c59d38d6a34f89b47d75975c&units=metric`)
    .then(rs => rs.json()) 
    .then(rs => {
    
    document.getElementById("temp").innerText=rs.main.temp;
    document.getElementById("feel_like").innerText=rs.main.feels_like;
    document.getElementById("humidity").innerText=rs.main.humidity;
    document.getElementById("speed").innerText=rs.main.speed ;
    for(i=0;i<rs.weather.length;i++){
        document.getElementById("icon").src=`https://openweathermap.org/img/wn/${icon}`
    }
    })
    }
        }

    
    
