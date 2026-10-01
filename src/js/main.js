// Variables
const trigger = document.querySelector(".custom-select-trigger");
const dropdown = document.querySelector(".custom-select-dropdown");
const searchInput = document.querySelector(".custom-select-search input");
const originalSelect = document.querySelector("#global-country");
const optionsContainer = document.querySelector(".custom-select-options");
const cityTrigger = document.querySelector(".simple-select-trigger");
const cityDropdown = document.querySelector(".simple-select-dropdown");
const cityOptionsContainer = document.querySelector(".simple-select-dropdown");
const originalCitySelect = document.querySelector("#global-city");
const yearTrigger = document.querySelector("#global-year-simple .simple-select-trigger");
const yearDropdown = document.querySelector("#global-year-simple .simple-select-dropdown");
const yearOptionsContainer = document.querySelector("#global-year-simple .simple-select-dropdown");
const originalYearSelect = document.querySelector("#global-year");
const exploreBtn= document.querySelector("#global-search-btn")
const holidaysContent =document.querySelector("#holidays-content")
const holidayEmptyState = document.querySelector(".empty-state")
const btnSelect = document.querySelector("#holiday-empty-state")
const clearBtn =document.querySelector("#clear-all-plans-btn")
holidayEmptyState.style.display ="visible"


// navs tabs variable


var sections = document.querySelectorAll(".view");
var navLinks = document.querySelectorAll(".nav-item");
var pageTitle = document.querySelector("#page-title");
var pageSubtitle = document.querySelector("#page-subtitle");


// end of navs tabs vaiable


// Base Class
class BaseSelect {
    constructor(trigger, dropdown, optionsContainer) {
        this.trigger = trigger;
        this.dropdown = dropdown;
        this.optionsContainer = optionsContainer;

        this.toggleDropdown();
    }

    toggleDropdown() {
        this.trigger.addEventListener("click", (e) => {
            e.stopPropagation();

            const isOpen = this.dropdown.classList.contains("open");

            if (isOpen) {
                this.closeSelect();
            } else {
                this.openDropdown();
            }
        });
    }

    openDropdown() {
        this.dropdown.classList.add("open");
        this.trigger.classList.add("open");
    }

    closeSelect() {
        this.dropdown.classList.remove("open");
        this.trigger.classList.remove("open");
    }

    clickOutside() {
        document.addEventListener("click", (e) => {
            if (
                !this.trigger.contains(e.target) &&
                !this.dropdown.contains(e.target)
            ) {
                this.closeSelect();
            }
        });
    }
}


// explore Manager
class ExploreManager {

    constructor() {
                

        this.btn = document.querySelector("#global-search-btn");

        this.events();

    }

    events() {

        this.btn.addEventListener("click", async () => {

            const countryCode = originalSelect.value;
            const year = originalYearSelect.value;
            updateSelectionBadge()
            showSelectionBadge();
            const cityName = originalCitySelect.value || ""; 
            const countryName = originalSelect.options[originalSelect.selectedIndex].text;
if (!countryCode) {
            Swal.fire({
                toast: true,
                position: 'bottom-end',
                icon: 'info',
                title: 'Please select a country first',
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                customClass: { popup: 'dark-toast' } 
            });
            return;
        }
         await getCitites(countryCode);
         showCountryInfo()
            holidayManager.getHolidays(year, countryCode);

            weekendManager.getLongWeekends(year, countryCode);

            const selectedCity = cityManager.citiesData[countryCode]
                ?.find(city => city.name === originalCitySelect.value);

            if (selectedCity) {

                weatherManager.getWeather(
                    selectedCity.lat,
                    selectedCity.lon
                );

                sunManager.getSunData(
                    selectedCity.lat,
                    selectedCity.lon
                );

                eventsManager.getEvents(
                    selectedCity.name,
countryCode
                );            
            }
Swal.fire({
            toast: true,
            position: 'bottom-end',
            icon: 'success',
            title: `Exploring ${countryName} ${cityName}!`,
            showConfirmButton: false,
            timer: 2000,
            timerProgressBar: true,
            customClass: { popup: 'success-toast' } 
        });
        });

    }

}
// Country Manager
class CountryManager extends BaseSelect {

    constructor( searchInput, originalSelect) {

        super(trigger, dropdown, optionsContainer);

        this.searchInput = searchInput;
        this.originalSelect = originalSelect;
        this.countries = [];

        this.clickOutside();
    }

    async getCountries() {

        try {

            let res = await fetch("https://date.nager.at/api/v3/AvailableCountries");

            if (!res.ok) {
                throw new Error("failed to fetch countries");
            }

            this.countries = await res.json();

            this.countries.sort((a, b) => {
                return a.name.localeCompare(b.name, "en", {
                    sensitivity: "base"
                });
            });

            this.displayCountries();

        } catch (error) {
            console.error(error);
        }
    }

    displayCountries() {

        this.optionsContainer.innerHTML = "";

        this.countries.forEach(element => {

            let optionDiv = document.createElement("div");
            optionDiv.classList.add("custom-select-option");

            optionDiv.setAttribute("data-name", element.name);
            optionDiv.setAttribute("data-value", element.countryCode);

            let flagImg = document.createElement("img");

            flagImg.src =
                `https://flagcdn.com/w40/${element.countryCode.toLowerCase()}.png`;

            flagImg.alt = element.countryCode;

            flagImg.classList.add("flag-img");

            flagImg.setAttribute("onerror", "this.style.display='none'");

            let nameSpan = document.createElement("span");
            nameSpan.classList.add("country-name");
            nameSpan.textContent = element.name;

            let codeSpan = document.createElement("span");
            codeSpan.classList.add("country-code");
            codeSpan.textContent = element.countryCode;

            optionDiv.append(flagImg, nameSpan, codeSpan);

            this.optionsContainer.appendChild(optionDiv);

            let option = document.createElement("option");

            option.value = element.countryCode;
            option.textContent = element.name;

            this.originalSelect.appendChild(option);

            optionDiv.addEventListener("click", () => {

                document.querySelector("#global-country-custom .selected-text").textContent = element.name;

                const mainFlag = document.querySelector(
                    ".custom-select-trigger .flag-img"
                );

                mainFlag.src = flagImg.src;
                mainFlag.style.display = "inline";

                this.originalSelect.value = element.countryCode;


                const selectedFlag =
                    document.querySelector("#selected-country-flag");

                const selectedName =
                    document.querySelector("#selected-country-name");

                const destinationContainer =
                    document.querySelector("#selected-destination");

                selectedFlag.src = flagImg.src;

                cityManager.updateCities(element.countryCode);
      originalCitySelect.value=""
      const currency = countryCurrency[element.countryCode];

if(currency){

    currencyManager.toSelect.value = currency;

}

const cityNameDisplay = document.querySelector("#selected-city-name");
if (cityNameDisplay) {
    cityNameDisplay.textContent = ""; 
}

               

                selectedName.textContent = element.name;

                destinationContainer.classList.remove("hidden");
                destinationContainer.classList.add("selected-destination");

                this.closeSelect();
            });

        });

    }

    searchCountries() {

        this.searchInput.addEventListener("input", () => {

            const term = this.searchInput.value.toLowerCase();

            const options =
                this.optionsContainer.querySelectorAll(".custom-select-option");

            options.forEach(opt => {

                const name =
                    opt.getAttribute("data-name").toLowerCase();

                opt.style.display =
                    name.includes(term) ? "flex" : "none";

            });

        });

    }

}
// City Manager
class CityManager extends BaseSelect {

    constructor( originalSelect) {

        super(cityTrigger, cityDropdown, cityOptionsContainer);

        this.originalSelect = originalSelect;

        this.citiesData = {
            "EG": 
        [{ name: "Cairo", lat: "30.0444", lon: "31.2357" },
        { name: "Alexandria", lat: "31.2001", lon: "29.9187" }]
        };

        this.clickOutside();
    }
updateCities(countryCode) {

    this.optionsContainer.innerHTML = "";
    this.originalSelect.innerHTML = "";
    const placeholderOption = document.createElement("option");

placeholderOption.value = "";
placeholderOption.textContent = "Select City";

this.originalSelect.appendChild(placeholderOption);

this.originalSelect.value = "";

    const cities = this.citiesData[countryCode];

    if (!countryCode) {
        this.optionsContainer.innerHTML =
            '<div class="simple-select-option no-results">Select a country first</div>';
        return;
    }

    if (!cities || cities.length === 0) {

        document.querySelector("#global-city-simple .selected-text").textContent =
            "No City Data Available";

        document.querySelector("#global-city-simple .selected-text")
            .classList.add("placeholder");

        this.optionsContainer.innerHTML =
            '<div class="simple-select-option no-results">No City Data Available</div>';

        return;
    }

    document.querySelector("#global-city-simple .selected-text").textContent =
        "Select City";

    document.querySelector("#global-city-simple .selected-text")
        .classList.add("placeholder");

    let defaultOption = document.createElement("div");
    defaultOption.className = "simple-select-option";
    defaultOption.textContent = "Select City";

    defaultOption.onclick = () => {
        document.querySelector("#global-city-simple .selected-text").textContent =
            "Select City";

        document.querySelector("#global-city-simple .selected-text")
            .classList.add("placeholder");

        this.closeSelect();
    };

    this.optionsContainer.appendChild(defaultOption);
    

    cities.forEach(city => {

        let div = document.createElement("div");
        div.className = "simple-select-option";
        div.textContent = city.name;

        div.setAttribute("data-value", city.name);
        div.setAttribute("data-lat", city.lat);
        div.setAttribute("data-lon", city.lon);

        let option = document.createElement("option");
        option.value = city.name;
        option.textContent = city.name;

        option.setAttribute("data-value", city.name);
        option.setAttribute("data-lat", city.lat);
        option.setAttribute("data-lon", city.lon);

        this.originalSelect.appendChild(option);

        div.onclick = () => this.selectCity(city);

        this.optionsContainer.appendChild(div);

    });
}
selectCity(city) {
    document.querySelector("#global-city-simple .selected-text").textContent = city.name;
    document.querySelector("#global-city-simple .selected-text").classList.remove("placeholder");
    this.originalSelect.value=city.name

    const destinationName = document.querySelector("#selected-city-name");
    if (destinationName) {
destinationName.textContent = "• " + city.name;}

    this.closeSelect();
}

}
// year manager
class YearManager extends BaseSelect {

    constructor(originalSelect) {

        super(yearTrigger, yearDropdown, yearOptionsContainer);

        this.originalSelect = originalSelect;

        this.yearsData = [
            { year: "2026" },
            { year: "2027" },
            { year: "2028" }
        ];

        this.displayYears();

        this.clickOutside();
    }

displayYears() {

    this.optionsContainer.innerHTML = "";
    this.originalSelect.innerHTML = "";

    this.yearsData.forEach(item => {

        let div = document.createElement("div");

        div.className = "simple-select-option";
        div.textContent = item.year;

        div.setAttribute("data-value", item.year);

        if (item.year === "2026") {
            div.classList.add("selected");
        }

        let option = document.createElement("option");

        option.value = item.year;
        option.textContent = item.year;

        option.setAttribute("data-value", item.year);

        if (item.year === "2026") {
            option.selected = true;
        }

        this.originalSelect.appendChild(option);

        div.onclick = () => this.selectYear(item, div);

        this.optionsContainer.appendChild(div);

    });

}

   selectYear(item, selectedDiv) {

    document.querySelector("#global-year-simple .selected-text").textContent = item.year;

    this.originalSelect.value = item.year;

    const options = this.optionsContainer.querySelectorAll(".simple-select-option");

    options.forEach(option => {
        option.classList.remove("selected");
    });

    selectedDiv.classList.add("selected");

    this.closeSelect();
}
}


// holiday manager

class HolidayManager{
    constructor(holidaysContent,holidayEmptyState){

        this.holidaysContent =holidaysContent ;

        this.holidayEmptyState =holidayEmptyState ;

    }
async  getHolidays(year, countryCode) {

    try {

        const response = await fetch(
            `https://date.nager.at/api/v3/PublicHolidays/${year}/${countryCode}`
        );
   if (!response.ok) {
                throw new Error("failed to fetch countries");
            }

        const holidays = await response.json();
        

        this.displayHolidays(holidays);

    } catch (error) {

        console.log(error);

    }

}
 displayHolidays(holidays) {
    this.holidayEmptyState.style.display = "none";
    this.holidaysContent.style.display = "visible";
    this.holidaysContent.innerHTML = "";

    holidays.forEach((holiday) => {
        const date = new Date(holiday.date);
        
        const card = document.createElement("div");
        card.className = "holiday-card";

        card.innerHTML = `
            <div class="holiday-card-header">
                <div class="holiday-date-box">
                    <span class="day">${date.getDate()}</span>
                    <span class="month">${date.toLocaleString("en-US", { month: "short" })}</span>
                </div>
                <button class="holiday-action-btn"><i class="fa-regular fa-heart"></i></button>
            </div>
            <h3>${holiday.localName}</h3>
            <p class="holiday-name">${holiday.name}</p>
            <div class="holiday-card-footer">
                <span><i class="fa-regular fa-calendar"></i> ${date.toLocaleString("en-US", { weekday: "long" })}</span>
                <span>${holiday.types[0]}</span>
            </div>
        `;

        card.querySelector(".holiday-action-btn").addEventListener("click", () => {
            this.saveToMyPlans(holiday);
        });

        this.holidaysContent.appendChild(card);
    });
}
saveToMyPlans(holiday){

    addPlan({

        id: holiday.date,

        type: "holiday",

        title: holiday.localName,

        subtitle: holiday.name,

        date: holiday.date,

        location: originalSelect.options[originalSelect.selectedIndex].text,

        icon: "fa-calendar-check"

    });

}

}

class LongWeekendManager {

    constructor(containerId, emptyStateId) {

        this.container = document.getElementById(containerId);

        this.emptyState = document.getElementById(emptyStateId);

    }

    async getLongWeekends(year, countryCode) {

        try {

            const response = await fetch(

                `https://date.nager.at/api/v3/LongWeekend/${year}/${countryCode}`

            );

            if (!response.ok) {

                throw new Error("Failed to fetch long weekends");

            }

            const weekends = await response.json();

            this.render(weekends);

        }

        catch (error) {

            console.log(error);

        }

    }

    render(weekends) {

        this.container.style.display = "grid";
        btnSelect.style.display ="none"


        this.container.innerHTML = "";

        if (!weekends || weekends.length === 0) {

            this.container.innerHTML = `

                <p class="no-data">No Long Weekends Found.</p>

            `;

            return;

        }

        weekends.forEach((item, index) => {

            const card = document.createElement("div");

            card.className = "lw-card";

            const daysHTML = `

                <div class="lw-day">

                    <span class="name">Wed</span>

                    <span class="num">7</span>

                </div>

                <div class="lw-day">

                    <span class="name">Thu</span>

                    <span class="num">8</span>

                </div>

                <div class="lw-day">

                    <span class="name">Fri</span>

                    <span class="num">9</span>

                </div>

                <div class="lw-day weekend">

                    <span class="name">Sat</span>

                    <span class="num">10</span>

                </div>

            `;

            card.innerHTML = `

                <div class="lw-card-header">

                    <span class="lw-badge">

                        <i class="fa-solid fa-calendar-days"></i>

                        ${item.dayCount} Days

                    </span>

                    <button class="holiday-action-btn">

                        <i class="fa-regular fa-heart"></i>

                    </button>

                </div>

                <h3>Long Weekend #${index + 1}</h3>

                <div class="lw-dates">

                    <i class="fa-regular fa-calendar"></i>

                    ${item.startDate} - ${item.endDate}

                </div>

                <div class="lw-info-box ${item.needBridgeDay ? "warning" : "success"}">

                    <i class="fa-solid ${item.needBridgeDay ? "fa-circle-info" : "fa-circle-check"}"></i>

                    ${item.needBridgeDay

                        ? "Requires taking a bridge day off"

                        : "No extra days off needed!"}

                </div>

                <div class="lw-days-visual">

                    ${daysHTML}

                </div>

            `;

            const saveBtn = card.querySelector(".holiday-action-btn");

         saveBtn.addEventListener("click", () => {

    addPlan({

        id: `${item.startDate}-${item.endDate}`,

        type: "longweekend",

        title: `Long Weekend (${item.dayCount} Days)`,

        subtitle: item.needBridgeDay
            ? "Requires Bridge Day"
            : "No Bridge Day Needed",

        date: `${item.startDate} → ${item.endDate}`,

        location:
            originalSelect.options[
                originalSelect.selectedIndex
            ].text,

        icon: "fa-umbrella-beach"

    });

    myPlansManager.renderMyPlans();

    updatePlansCounter();

});

            this.container.appendChild(card);

        });

    }
    

}

class WeatherManager {

    constructor() {

        this.currentContainer = document.querySelector(".weather-hero-card");
this.currentContainer.innerHTML="";
        this.detailsContainer = document.querySelector(".weather-details-grid");

        this.hourlyContainer = document.querySelector(".hourly-scroll");

        this.dailyContainer = document.querySelector(".forecast-list");
        this.emptyState = document.querySelector("#weather-empty-state");
        this.weatherContent =document.querySelector("#weather-content");

    }

    async getWeather(lat, lon) {

        try {

            const response = await fetch(

                `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,uv_index&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,wind_direction_10m_dominant&timezone=auto`

            );

            if (!response.ok) {

                throw new Error("Failed to fetch weather");

            }

            const data = await response.json();

            console.log(data);

            this.render(data);

        } catch (error) {

            console.log(error);

        }

    }

    render(data) {
this.showWeather()
        this.renderCurrent(data);

        this.renderHourly(data);

        this.renderDaily(data);

    }

  renderCurrent(data) {

    const current = data.current;
    const daily = data.daily;

    const now = new Date(current.time);
    const sunrise = new Date(daily.sunrise[0]);
    const sunset = new Date(daily.sunset[0]);

    const isDay = now >= sunrise && now <= sunset;
    const weatherClass =
    this.getWeatherClass(current.weather_code, isDay);

    const weatherIcon = this.getWeatherIcon(current.weather_code, isDay);
    const weatherText = this.getWeatherText(current.weather_code);
    const uvLevel = this.getUVLevel(current.uv_index);
    const windDirection = this.getWindDirection(current.wind_direction_10m);
    this.currentContainer.className = "weather-hero-card";

this.currentContainer.classList.add(weatherClass);

    this.currentContainer.innerHTML = `

    <div class="weather-location">

        <i class="fa-solid fa-location-dot"></i>

        <span>${originalCitySelect.value}</span>

        <span class="weather-time">
            ${now.toLocaleDateString("en-US", {
                weekday: "long",
                month: "short",
                day: "numeric"
            })}
        </span>

    </div>

    <div class="weather-hero-main">

        <div class="weather-hero-left">

            <div class="weather-hero-icon">
                ${weatherIcon}
            </div>

            <div class="weather-hero-temp">

                <span class="temp-value">
                    ${Math.round(current.temperature_2m)}
                </span>

                <span class="temp-unit">
                    °C
                </span>

            </div>

        </div>

        <div class="weather-hero-right">

            <div class="weather-condition">
                ${weatherText}
            </div>

            <div class="weather-feels">
                Feels Like ${Math.round(current.apparent_temperature)}°C
            </div>

            <div class="weather-high-low">

                <span class="high">
                    ↑ ${Math.round(daily.temperature_2m_max[0])}°
                </span>

                <span class="low">
                    ↓ ${Math.round(daily.temperature_2m_min[0])}°
                </span>

            </div>

        </div>

    </div>
   


    `;

    this.detailsContainer.innerHTML = `
    

    <div class="weather-detail-card">

        <div class="detail-icon humidity">
            <i class="fa-solid fa-droplet"></i>
        </div>

        <div class="detail-info">

            <span class="detail-label">
                Humidity
            </span>

            <span class="detail-value">
                ${current.relative_humidity_2m}%
            </span>

        </div>

        <div class="detail-bar">

            <div class="detail-bar-fill"
                 style="width:${current.relative_humidity_2m}%">

            </div>

        </div>

    </div>

    <div class="weather-detail-card">

        <div class="detail-icon wind">
            <i class="fa-solid fa-wind"></i>
        </div>

        <div class="detail-info">

            <span class="detail-label">
                Wind
            </span>

            <span class="detail-value">
                ${current.wind_speed_10m} km/h
            </span>

        </div>

        <div class="detail-extra">
            ${windDirection}
        </div>

    </div>

    <div class="weather-detail-card">

        <div class="detail-icon uv">
            <i class="fa-solid fa-sun"></i>
        </div>

        <div class="detail-info">

            <span class="detail-label">
                UV Index
            </span>

            <span class="detail-value">
                ${current.uv_index}
            </span>

        </div>

        <div class="detail-extra">
            ${uvLevel}
        </div>

    </div>

    <div class="weather-detail-card">

        <div class="detail-icon precip">
            <i class="fa-solid fa-cloud-rain"></i>
        </div>

        <div class="detail-info">

            <span class="detail-label">
                Rain
            </span>

            <span class="detail-value">
                ${daily.precipitation_probability_max[0]}%
            </span>

        </div>

        <div class="detail-extra">
            ${daily.precipitation_sum[0]} mm
        </div>

    </div>

    <div class="weather-detail-card sunrise-sunset">

        <div class="sun-times-visual">

            <div class="sun-time sunrise">

                <i class="fa-solid fa-sun"></i>

                <span class="sun-label">
                    Sunrise
                </span>

                <span class="sun-value">
                    ${this.formatTime(daily.sunrise[0])}
                </span>

            </div>

            <div class="sun-time sunset">

                <i class="fa-solid fa-moon"></i>

                <span class="sun-label">
                    Sunset
                </span>

                <span class="sun-value">
                    ${this.formatTime(daily.sunset[0])}
                </span>

            </div>

        </div>

    </div>

    `;

}
renderHourly(data) {
    this.hourlyContainer.innerHTML = "";
    const currentHour = new Date().getHours();
    
    const iconSVG = `<svg class="svg-inline--fa fa-sun" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="sun" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path fill="currentColor" d="M361.5 1.2c5 2.1 8.6 6.6 9.6 11.9L391 121l107.9 19.8c5.3 1 9.8 4.6 11.9 9.6s1.5 10.7-1.6 15.2L446.9 256l62.3 90.3c3.1 4.5 3.7 10.2 1.6 15.2s-6.6 8.6-11.9 9.6L391 391 371.1 498.9c-1 5.3-4.6 9.8-9.6 11.9s-10.7 1.5-15.2-1.6L256 446.9l-90.3 62.3c-4.5 3.1-10.2 3.7-15.2 1.6s-8.6-6.6-9.6-11.9L121 391 13.1 371.1c-5.3-1-9.8-4.6-11.9-9.6s-1.5-10.7 1.6-15.2L65.1 256 2.8 165.7c-3.1-4.5-3.7-10.2-1.6-15.2s6.6-8.6 11.9-9.6L121 121 140.9 13.1c1-5.3 4.6-9.8 9.6-11.9s10.7-1.5 15.2 1.6L256 65.1 346.3 2.8c4.5-3.1 10.2-3.7 15.2-1.6zM160 256a96 96 0 1 1 192 0 96 96 0 1 1 -192 0zm224 0a128 128 0 1 0 -256 0 128 128 0 1 0 256 0z"></path></svg>`;

    for (let i = 0; i < 24; i++) {
        const temp = Math.round(data.hourly.temperature_2m[i]);

        let displayTime;
        if (i === currentHour) {
            displayTime = "Now";
        } else {
            let hour = i % 12;
            if (hour === 0) hour = 12;
            const period = i < 12 ? "AM" : "PM";
            displayTime = `${hour} ${period}`;
        }

        const card = document.createElement("div");
        card.className = i === currentHour ? "hourly-item now" : "hourly-item";

        card.innerHTML = `
            <span class="hourly-time">${displayTime}</span>
            <div class="hourly-icon">
                ${iconSVG}
            </div>
            <span class="hourly-temp">${temp}°</span>

        `;

        this.hourlyContainer.appendChild(card);
    }
}
renderDaily(data) {
    this.dailyContainer.innerHTML = "";

    const fixedIconSVG = `<svg class="svg-inline--fa fa-sun" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="sun" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path fill="currentColor" d="M361.5 1.2c5 2.1 8.6 6.6 9.6 11.9L391 121l107.9 19.8c5.3 1 9.8 4.6 11.9 9.6s1.5 10.7-1.6 15.2L446.9 256l62.3 90.3c3.1 4.5 3.7 10.2 1.6 15.2s-6.6 8.6-11.9 9.6L391 391 371.1 498.9c-1 5.3-4.6 9.8-9.6 11.9s-10.7 1.5-15.2-1.6L256 446.9l-90.3 62.3c-4.5 3.1-10.2 3.7-15.2 1.6s-8.6-6.6-9.6-11.9L121 391 13.1 371.1c-5.3-1-9.8-4.6-11.9-9.6s-1.5-10.7 1.6-15.2L65.1 256 2.8 165.7c-3.1-4.5-3.7-10.2-1.6-15.2s6.6-8.6 11.9-9.6L121 121 140.9 13.1c1-5.3 4.6-9.8 9.6-11.9s10.7-1.5 15.2 1.6L256 65.1 346.3 2.8c4.5-3.1 10.2-3.7 15.2-1.6zM160 256a96 96 0 1 1 192 0 96 96 0 1 1 -192 0zm224 0a128 128 0 1 0 -256 0 128 128 0 1 0 256 0z"></path></svg>`;

    data.daily.time.forEach((day, index) => {
        const date = new Date(day);
        const dayName = index === 0 ? "Today" : date.toLocaleDateString("en-US", { weekday: "short" });
        const dayDate = date.toLocaleDateString("en-US", { day: "numeric", month: "short" });
        const max = Math.round(data.daily.temperature_2m_max[index]);
        const min = Math.round(data.daily.temperature_2m_min[index]);
        const rain = data.daily.precipitation_probability_max[index];

        const row = document.createElement("div");
        row.className = index === 0 ? "forecast-day today" : "forecast-day";

        row.innerHTML = `

            <div class="forecast-day-name">
                <span class="day-label">${dayName}</span>
                <span class="day-date">${dayDate}</span>
            </div>

            <div class="forecast-icon">
                ${fixedIconSVG}
            </div>

            <div class="forecast-temps">
                <span class="temp-max">${max}°</span>
                <span class="temp-min">${min}°</span>
            </div>

            <div class="forecast-precip">
                <i class="fa-solid fa-droplet"></i>
                <span>${rain}%</span>
            </div>
        `;

        this.dailyContainer.appendChild(row);
    });
}
getWeatherIcon(code, isDay) {
    if (code === 0) {
        return isDay ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-cloud-sun"></i>';
    }

    if (code >= 1 && code <= 3) {
        return '<i class="fa-solid fa-cloud-sun"></i>';
    }

    if (code >= 51 && code <= 67) return '<i class="fa-solid fa-cloud-rain"></i>';
    if (code >= 71 && code <= 77) return '<i class="fa-solid fa-snowflake"></i>';
    
    // الحالة الافتراضية
    return '<i class="fa-solid fa-cloud"></i>';
}
getWeatherText(code){

    switch(code){

        case 0:
        case 1:
        case 2:
        case 3:
            return "Partly Cloudy";

        case 45:
        case 48:
            return "Fog";

        case 51:
        case 53:
        case 55:
            return "Drizzle";

        case 61:
        case 63:
        case 65:
            return "Rain";

        case 71:
        case 73:
        case 75:
            return "Snow";

        case 95:
            return "Thunderstorm";

        default:
            return "Cloudy";
    }

}
formatTime(time){

    return new Date(time).toLocaleTimeString("en-US",{

        hour:"numeric",
        minute:"2-digit",
        hour12:true

    });

}
getWindDirection(deg){

    const directions=[
        "N",
        "NE",
        "E",
        "SE",
        "S",
        "SW",
        "W",
        "NW"
    ];

    return directions[Math.round(deg/45)%8];

}
getUVLevel(uv){

    if(uv<=2) return "Low";

    if(uv<=5) return "Moderate";

    if(uv<=7) return "High";

    if(uv<=10) return "Very High";

    return "Extreme";

}
showEmptyState() {

    this.emptyState.style.display = "flex";
    this.weatherContent.style.display = "none";

}

showWeather() {

    this.emptyState.style.display = "none";
    this.weatherContent.style.display = "block";

}
getWeatherClass(code, isDay) {

    // Clear Sky

    if (code === 0) {

        return isDay ? "weather-sunny" : "weather-cloudy";

    }

    // Clouds

    if (code >= 1 && code <= 3) {

        return "weather-cloudy";

    }

    // Fog

    if (code === 45 || code === 48) {

        return "weather-foggy";

    }

    // Rain + Drizzle

    if (

        (code >= 51 && code <= 67) ||

        (code >= 80 && code <= 82)

    ) {

        return "weather-rainy";

    }

    // Snow

    if (code >= 71 && code <= 77) {

        return "weather-snowy";

    }

    // Thunderstorm

    if (code >= 95) {

        return "weather-stormy";

    }

    return "weather-default";

}

}


class SunManager {

    constructor() {
this.emptyState = document.querySelector("#sun-empty-state");

 this.content = document.querySelector("#sun-content");

    }

    async getSunData(lat, lng) {

        try {

            const response = await fetch(
                `https://api.sunrise-sunset.org/json?lat=${lat}&lng=${lng}&date=today&formatted=0`
            );

            if (!response.ok)
                throw new Error("Failed");

            const data = await response.json();

            if (data.status === "OK") {

                this.render(data.results);

            }

        }

        catch(error){

            console.log(error);

        }

    }

    render(results){

        const format = (time)=>{

            return new Date(time).toLocaleTimeString([],{

                hour:"2-digit",
                minute:"2-digit"

            });

        };

        const totalSeconds = results.day_length;

        const hours = Math.floor(totalSeconds / 3600);

        const minutes = Math.floor((totalSeconds % 3600)/60);
        const daylightPercent = ((totalSeconds / 86400) * 100).toFixed(1);

const darknessSeconds = 86400 - totalSeconds;

const darknessHours = Math.floor(darknessSeconds / 3600);

const darknessMinutes = Math.floor((darknessSeconds % 3600) / 60);
this.showContent();

        this.content.innerHTML = `

          <div class="sun-main-card">

            <div class="sun-times-grid">

                <div class="sun-time-card dawn">

                    <div class="icon">
                        <i class="fa-solid fa-moon"></i>
                    </div>

                    <div class="label">
                        Dawn
                    </div>

                    <div class="time">
                        ${format(results.civil_twilight_begin)}
                    </div>

                </div>

                <div class="sun-time-card sunrise">

                    <div class="icon">
                        <i class="fa-solid fa-sun"></i>
                    </div>

                    <div class="label">
                        Sunrise
                    </div>

                    <div class="time">
                        ${format(results.sunrise)}
                    </div>

                </div>

                <div class="sun-time-card noon">

                    <div class="icon">
                        <i class="fa-solid fa-sun"></i>
                    </div>

                    <div class="label">
                        Solar Noon
                    </div>

                    <div class="time">
                        ${format(results.solar_noon)}
                    </div>

                </div>

                <div class="sun-time-card sunset">

                    <div class="icon">
                        <i class="fa-solid fa-sun"></i>
                    </div>

                    <div class="label">
                        Sunset
                    </div>

                    <div class="time">
                        ${format(results.sunset)}
                    </div>

                </div>

                <div class="sun-time-card dusk">

                    <div class="icon">
                        <i class="fa-solid fa-moon"></i>
                    </div>

                    <div class="label">
                        Dusk
                    </div>

                    <div class="time">
                        ${format(results.civil_twilight_end)}
                    </div>

                </div>

                <div class="sun-time-card daylight">

                    <div class="icon">
                        <i class="fa-solid fa-hourglass-half"></i>
                    </div>

                    <div class="label">
                        Day Length
                    </div>

                    <div class="time">
                        ${hours}h ${minutes}m
                    </div>

                </div>

            </div>

        </div>
        <br/> <br/>
        <div class="day-length-card">

    <h3>
        <i class="fa-solid fa-chart-pie"></i>
        Daylight Distribution
    </h3>

    <div class="day-progress">

        <div class="day-progress-bar">

            <div class="day-progress-fill"
                 style="width:${daylightPercent}%">

            </div>

        </div>

    </div>

    <div class="day-length-stats">

        <div class="day-stat">

            <div class="value">
                ${hours}h ${minutes}m
            </div>

            <div class="label">
                Daylight
            </div>

        </div>

        <div class="day-stat">

            <div class="value">
                ${daylightPercent}%
            </div>

            <div class="label">
                of 24 Hours
            </div>

        </div>

        <div class="day-stat">

            <div class="value">
                ${darknessHours}h ${darknessMinutes}m
            </div>

            <div class="label">
                Darkness
            </div>

        </div>

    </div>

</div>
        
        `;

    }
       showEmptyState() {

    this.emptyState.style.display = "flex";
    this.content.style.display = "none";

}

showContent() {

    this.emptyState.style.display = "none";
    this.content.style.display = "block";

}

}
class EventsManager {

    constructor() {

        this.apiKey = "YElAOnYA6eOaSGHs10ZGlN2GxE8N9N2i";

        this.eventsContainer = document.querySelector("#events-content");

        this.emptyState = document.querySelector("#events-empty-state");

    this.showEmptyState();

    }

    async getEvents(city, countryCode) {

        try {

            const response = await fetch(

                `https://app.ticketmaster.com/discovery/v2/events.json?apikey=${this.apiKey}&city=${encodeURIComponent(city)}&countryCode=${countryCode}&size=20`

            );

            if (!response.ok)

                throw new Error("Failed to load events");

            const data = await response.json();

            console.log(data);

            this.renderEvents(data);

        }

        catch (error) {

            console.log(error);

        }

    }

    renderEvents(data) {

        this.eventsContainer.innerHTML = "";
      
if (!data._embedded || !data._embedded.events) {

    this.emptyState.querySelector("h3").textContent =
        "No Events Found";

    this.emptyState.querySelector("p").textContent =
        "No events available for this city.";

    this.showEmptyState();

    return;


        }
        this.showContent();

        data._embedded.events.forEach(event => {

            const image =

                event.images?.find(img => img.ratio === "16_9")?.url ||

                event.images?.[0]?.url ||

                "https://placehold.co/600x300";

            const venue = event._embedded?.venues?.[0];

            const venueName = venue?.name || "";

            const city = venue?.city?.name || "";

            const category =

                event.classifications?.[0]?.segment?.name || "Event";

            const date = event.dates?.start?.localDate || "";

            const time = event.dates?.start?.localTime || "";

            this.eventsContainer.innerHTML += `

            <div class="event-card">

                <div class="event-card-image">

                    <img src="${image}" alt="${event.name}">

                    <span class="event-card-category">

                        ${category}

                    </span>

                    <button class="event-card-save">

                        <i class="fa-regular fa-heart"></i>

                    </button>

                </div>

                <div class="event-card-body">

                    <h3>${event.name}</h3>

                    <div class="event-card-info">

                        <div>

                            <i class="fa-regular fa-calendar"></i>

                            ${date}${time ? ` at ${time}` : ""}

                        </div>

                        <div>

                            <i class="fa-solid fa-location-dot"></i>

                            ${venueName}, ${city}

                        </div>

                    </div>

                    <div class="event-card-footer">

                        <button class="btn-event save-event-btn">

                            <i class="fa-regular fa-heart"></i>

                            Save

                        </button>

                        <a href="${event.url}"

                           target="_blank"

                           class="btn-buy-ticket">

                            <i class="fa-solid fa-ticket"></i>

                            Buy Tickets

                        </a>

                    </div>

                </div>

            </div>

            `;
            const card = this.eventsContainer.lastElementChild;

card.querySelector(".save-event-btn").addEventListener("click", () => {

    addPlan({

        id: event.id,

        type: "event",

        title: event.name,

        subtitle: category,

        date: `${date}${time ? " " + time : ""}`,

        location: `${venueName}, ${city}`,

        icon: "fa-ticket"

    });

    myPlansManager.renderMyPlans();

    updatePlansCounter();

});

        });

    }
    showEmptyState(){

    this.emptyState.style.display = "flex";

    this.eventsContainer.style.display = "none";

}

showContent(){

    this.emptyState.style.display = "none";

    this.eventsContainer.style.display = "grid";

}

}
class CurrencyManager {

    constructor() {

        this.apiKey = "baea722d41e17d791fc96e8e";

        this.amountInput = document.querySelector("#currency-amount");

        this.fromSelect = document.querySelector("#currency-from");

        this.toSelect = document.querySelector("#currency-to");

        this.convertBtn = document.querySelector("#convert-btn");

        this.swapBtn = document.querySelector("#swap-currencies-btn");

        this.resultBox = document.querySelector("#currency-result");

        this.popularContainer = document.querySelector("#popular-currencies");
        this.currencies = [

["USD","US Dollar"],
["EUR","Euro"],
["GBP","British Pound"],
["EGP","Egyptian Pound"],
["AED","UAE Dirham"],
["SAR","Saudi Riyal"],
["JPY","Japanese Yen"],
["CAD","Canadian Dollar"],
["AUD","Australian Dollar"],
["INR","Indian Rupee"],
["CNY","Chinese Yuan"],
["TRY","Turkish Lira"]

];
this.fillCurrencies();
this.getLatest();



        this.events();

    }

    events() {

        this.convertBtn.addEventListener("click", () => {

            const amount = this.amountInput.value;

            const from = this.fromSelect.value;

            const to = this.toSelect.value;

            this.convert(amount, from, to);

        });

        this.swapBtn.addEventListener("click", () => {

            const temp = this.fromSelect.value;

            this.fromSelect.value = this.toSelect.value;

            this.toSelect.value = temp;

        });

    }
    fillCurrencies() {

    this.fromSelect.innerHTML = "";

    this.toSelect.innerHTML = "";

    this.currencies.forEach(currency => {

        const option1 = document.createElement("option");

        option1.value = currency[0];

        option1.textContent = `${currency[0]} - ${currency[1]}`;

        this.fromSelect.appendChild(option1);

        const option2 = option1.cloneNode(true);

        this.toSelect.appendChild(option2);

    });

    this.fromSelect.value = "USD";

    this.toSelect.value = "EGP";

}
    async convert(amount, from, to) {

    try {

        const response = await fetch(

            `https://v6.exchangerate-api.com/v6/${this.apiKey}/pair/${from}/${to}/${amount}`

        );

        if (!response.ok)
            throw new Error("Failed");

        const data = await response.json();

        console.log(data);

        this.renderConversion(data, amount, from, to);

    }

    catch(error){

        console.log(error);

    }

}

renderConversion(data, amount, from, to){

    this.resultBox.innerHTML = `

        <div class="conversion-display">

            <div class="conversion-from">

                <span class="amount">
                    ${Number(amount).toFixed(2)}
                </span>

                <span class="currency-code">
                    ${from}
                </span>

            </div>

            <div class="conversion-equals">

                <i class="fa-solid fa-equals"></i>

            </div>

            <div class="conversion-to">

                <span class="amount">

                    ${data.conversion_result.toFixed(2)}

                </span>

                <span class="currency-code">

                    ${to}

                </span>

            </div>

        </div>

        <div class="exchange-rate-info">

            <p>

                1 ${from} = ${data.conversion_rate} ${to}

            </p>

            <small>

                Last Update :
                ${data.time_last_update_utc}

            </small>

        </div>

    `;

}
async getLatest(base = "USD") {

    try {

        const response = await fetch(
            `https://v6.exchangerate-api.com/v6/${this.apiKey}/latest/${base}`
        );

        if (!response.ok)
            throw new Error("Failed");

        const data = await response.json();


        this.renderPopularCurrencies(data);

    }

    catch(error){

        console.log(error);

    }

}
renderPopularCurrencies(data){

    this.popularContainer.innerHTML = "";

    const currencies = [

        {

            code:"EUR",

            name:"Euro",

            flag:"eu"

        },

        {

            code:"GBP",

            name:"British Pound",

            flag:"gb"

        },

        {

            code:"EGP",

            name:"Egyptian Pound",

            flag:"eg"

        },

        {

            code:"AED",

            name:"UAE Dirham",

            flag:"ae"

        },

        {

            code:"SAR",

            name:"Saudi Riyal",

            flag:"sa"

        },

        {

            code:"JPY",

            name:"Japanese Yen",

            flag:"jp"

        },

        {

            code:"CAD",

            name:"Canadian Dollar",

            flag:"ca"

        },

        {

            code:"INR",

            name:"Indian Rupee",

            flag:"in"

        }

    ];

    currencies.forEach(currency=>{

        const card=document.createElement("div");

        card.className="popular-currency-card";

        card.innerHTML=`

            <img src="https://flagcdn.com/w40/${currency.flag}.png"

                 class="flag">

            <div class="info">

                <div class="code">

                    ${currency.code}

                </div>

                <div class="name">

                    ${currency.name}

                </div>

            </div>

            <div class="rate">

                ${data.conversion_rates[currency.code]}

            </div>

        `;

        this.popularContainer.appendChild(card);

    });

}
}
const countryCurrency = {

    EG:"EGP",
    US:"USD",
    GB:"GBP",
    FR:"EUR",
    DE:"EUR",
    IT:"EUR",
    ES:"EUR",
    SA:"SAR",
    AE:"AED",
    JP:"JPY",
    CA:"CAD",
    AU:"AUD",
    IN:"INR",
    TR:"TRY"

};
// myplans
function getPlans() {

    return JSON.parse(localStorage.getItem("myPlans")) || [];

}

function savePlans(plans) {

    localStorage.setItem("myPlans", JSON.stringify(plans));

}

function addPlan(plan) {

    let plans = getPlans();

    const exists = plans.some(item => item.id === plan.id);

    if (exists) {

Swal.fire({
            toast: true,
            position: 'bottom-end',
            icon: 'info',
            title: "Already saved!",
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
            customClass: { popup: 'dark-toast' }
        });
        return;

    }

    plans.push(plan);

    savePlans(plans);

updatePlansCounter()
myPlansManager.renderMyPlans();
Swal.fire({
        toast: true,
        position: 'bottom-end',
        icon: 'success',
        title: "Saved to My Plans!",
        showConfirmButton: false,
        timer: 2000,
        timerProgressBar: true,
        customClass: { popup: 'success-toast' }
    });
}

class MyPlansManager {

    constructor() {

        this.container = document.querySelector("#plans-content");
        this.currentFilter = "all";

this.filterEvents();
this.clearBtn = document.querySelector("#clear-all-plans-btn");
this.events();

    }

    renderMyPlans(filter = "all") {

    const plans = getPlans();

    const filteredPlans =

        filter === "all"

            ? plans

            : plans.filter(plan => plan.type === filter);

    if (filteredPlans.length === 0) {

        this.container.innerHTML = `

      <div class="empty-state">
              <div class="empty-icon"><i class="fa-solid fa-heart-crack"></i></div>
              <h3>No Saved Plans Yet</h3>
              <p>Start exploring and save holidays, events, or long weekends you like!</p>
              <button class="btn-primary" id="start-exploring-btn">
                <i class="fa-solid fa-compass"></i> Start Exploring
              </button>
            </div>

        `;
const exploreBtn = document.querySelector("#start-exploring-btn");

exploreBtn.addEventListener("click", () => {

    document.querySelector('[data-view="dashboard"]').click();

});
        return;

    }

    this.container.innerHTML = "";

    filteredPlans.forEach(plan => {

        this.container.innerHTML += `

        <div class="plan-card">

            <span class="plan-card-type ${plan.type}">

${

        plan.type === "holiday"

            ? "Holiday"

            : plan.type === "event"

            ? "Event"

            : "Long Weekend"

    }
            </span>

            <div class="plan-card-content">

                <h4>${plan.title}</h4>

                <p class="plan-subtitle">

                    ${plan.subtitle || ""}

                </p>

                <div class="plan-card-details">

                    <div>

                        <i class="fa-regular fa-calendar"></i>

                        ${plan.date}

                    </div>

                    <div>

                        <i class="fa-solid ${plan.icon}"></i>

                        ${plan.location}

                    </div>

                </div>

                <button

                    class="btn-plan-remove"

                    data-id="${plan.id}">

                    <i class="fa-solid fa-trash "></i>

                    Remove

                </button>

            </div>

        </div>

        `;

    });

    this.deleteEvents();
this.updateFilterCounters();
    this.updateCounters();

}

    deleteEvents() {

        document.querySelectorAll(".btn-plan-remove")

        .forEach(btn => {

            btn.addEventListener("click", () => {

                this.remove(btn.dataset.id);

            });

        });

    }

   remove(id){

    Swal.fire({

        title: "Remove this plan?",

        text: "You can save it again later.",

        icon: "warning",

        showCancelButton: true,

        confirmButtonColor: "#d33",

        cancelButtonColor: "#3085d6",

        confirmButtonText: "Yes, Remove"

    }).then((result)=>{

        if(result.isConfirmed){

            let plans = getPlans();

            plans = plans.filter(plan =>

                String(plan.id) !== String(id)

            );

            savePlans(plans);

            updatePlansCounter();

            this.renderMyPlans(this.currentFilter);

            this.updateFilterCounters();

            Swal.fire({

                toast:true,

                position:"bottom-end",
                title:"Plan Removed!",

                icon:"success",


                showConfirmButton:false,

                timer:2500,

                timerProgressBar:true

            });

        }

    });

}
     updateCounters() {

    const plans = getPlans();

    document.querySelector("#filter-all-count").textContent =

        plans.length;

    document.querySelector("#filter-holiday-count").textContent =

        plans.filter(p => p.type === "holiday").length;

    document.querySelector("#filter-event-count").textContent =

        plans.filter(p => p.type === "event").length;

    document.querySelector("#filter-lw-count").textContent =

        plans.filter(p => p.type === "longweekend").length;

}
    filterEvents() {

    document.querySelectorAll(".plan-filter")

    .forEach(btn => {

        btn.addEventListener("click", () => {

            document
                .querySelectorAll(".plan-filter")
                .forEach(b => b.classList.remove("active"));

            btn.classList.add("active");

            this.currentFilter = btn.dataset.filter;

            this.renderMyPlans(this.currentFilter);

        });

    });

}
updateFilterCounters() {

    const plans = getPlans();

    document.querySelector("#filter-all-count").textContent =
        plans.length;

    document.querySelector("#filter-holiday-count").textContent =
        plans.filter(plan => plan.type === "holiday").length;

    document.querySelector("#filter-event-count").textContent =
        plans.filter(plan => plan.type === "event").length;

    document.querySelector("#filter-lw-count").textContent =
        plans.filter(plan => plan.type === "longweekend").length;

}
events() {

    this.clearBtn.addEventListener("click", () => {

        this.clearAll();

    });

}
clearAll() {

    const plans = getPlans();

    if (plans.length === 0) {

        Swal.fire({

            icon: "info",

            title: "Nothing to clear",

            text: "Your plans list is already empty."

        });

        return;

    }

    Swal.fire({

        title: "Clear all plans?",

        text: "This action cannot be undone.",

        icon: "warning",

        showCancelButton: true,

        confirmButtonColor: "#d33",

        cancelButtonColor: "#3085d6",

        confirmButtonText: "Yes, clear all"

    }).then((result) => {

        if (result.isConfirmed) {

            localStorage.removeItem("myPlans");

            this.renderMyPlans();

            updatePlansCounter();

            this.updateFilterCounters();

            Swal.fire({

                icon: "success",

                title: "Done!",

                text: "All plans have been removed."

            });

        }

    });

}
}

function updatePlansCounter() {

    const plans = getPlans();

    const sidebarCounter = document.querySelector("#plans-count");

    const dashboardCounter = document.querySelector("#stat-saved");

    sidebarCounter.textContent = plans.length;

    dashboardCounter.textContent = plans.length;

    if (plans.length > 0) {

        sidebarCounter.classList.remove("hidden");

    } else {

        sidebarCounter.classList.add("hidden");

    }

}
// end of plans
function updateSelectionBadge() {

    const countryCode = originalSelect.value.toLowerCase();

    const countryName =

        originalSelect.options[

            originalSelect.selectedIndex

        ].text;

    const cityName = originalCitySelect.value;

    const year = originalYearSelect.value;
  

    
    
    

    document.querySelectorAll(".selection-flag")

        .forEach(flag => {

            flag.src =

                `https://flagcdn.com/w40/${countryCode}.png`;

            flag.alt = countryName;

        });

    document.querySelectorAll(".selection-country")

        .forEach(country => {

            country.textContent = countryName;

        });

    document.querySelectorAll(".selection-city")

        .forEach(city => {

            city.textContent = cityName

                ? ` ${cityName}`

                : "";

        });

    document.querySelectorAll(".selection-year")

        .forEach(item => {

            item.textContent = year;
  
        });
    }
    function showSelectionBadge() {

    document.querySelectorAll(".view-header-selection").forEach(item => {

        item.style.display = "flex";

    });

}

function hideSelectionBadge() {

    document.querySelectorAll(".view-header-selection").forEach(item => {

        item.style.display = "none";

    });

}
hideSelectionBadge();

// Objects
const yearManager = new YearManager(originalYearSelect);
const cityManager = new CityManager(originalCitySelect,);
const countryManager = new CountryManager( searchInput, originalSelect,);
const holidayManager = new HolidayManager(holidaysContent, holidayEmptyState);
const weekendManager = new LongWeekendManager(
    "lw-content",
    "holiday-empty-state"
);
const sunManager= new SunManager();
const weatherManager = new WeatherManager();
const currencyManager = new CurrencyManager();
const eventsManager = new EventsManager();
const exploreManager = new ExploreManager();

// calling of methods
countryManager.getCountries();
countryManager.searchCountries();
weatherManager.showEmptyState();
sunManager.showEmptyState();
updateSelectionBadge()



// events
//  button of clear destination 
document.querySelector("#clear-selection-btn").addEventListener("click", function() {
    const destinationContainer = document.getElementById("selected-destination");
    destinationContainer.classList.add("hidden");

    document.querySelector("#selected-city-name").textContent = "";
    document.querySelector("#global-city-simple .selected-text").textContent = "Select City";
    document.querySelector("#global-city-simple .selected-text").classList.add("placeholder");

    
    const countrySelect = document.querySelector("#global-country");
    if (countrySelect) {
        countrySelect.value = "";
    }

    const countryTrigger = document.querySelector("#global-country-custom .selected-text");
    if (countryTrigger) {
        countryTrigger.textContent = "Select Country";
    }

    const mainFlag = document.querySelector(".custom-select-trigger .flag-img");
    if (mainFlag) {
        mainFlag.style.display = "none";
    }
    Swal.fire({
        toast: true,
        position: 'bottom-end',
        icon: 'info',
        title: 'Selection cleared',
        showConfirmButton: false,
        timer: 2000,
        timerProgressBar: true,
        customClass: { popup: 'dark-toast' } 
    });

});
// end button of clear destination 




//  start of navs tabs
function displaTabs(){
for (var i = 0; i < sections.length; i++) {

    sections[i].style.display = "none";

}

document.querySelector("#dashboard-view").style.display = "block";

for (var i = 0; i < navLinks.length; i++) {

    navLinks[i].addEventListener("click", function (e) {

        e.preventDefault();


        for (var j = 0; j < sections.length; j++) {

            sections[j].style.display = "none";

        }


        for (var j = 0; j < navLinks.length; j++) {

            navLinks[j].classList.remove("active");

        }


        this.classList.add("active");


        var view = this.getAttribute("data-view");
updateURL(view);

        document.getElementById(view + "-view").style.display = "block";


        if (view == "dashboard") {

            pageTitle.innerHTML = "Dashboard";

            pageSubtitle.innerHTML = "Welcome back! Ready to plan your next adventure?";

        }

        else if (view == "holidays") {

            pageTitle.innerHTML = "Holidays";

            pageSubtitle.innerHTML = "Explore public holidays around the world";

        }

        else if (view == "events") {

            pageTitle.innerHTML = "Events";

            pageSubtitle.innerHTML = "Discover amazing events around the world";

        }

        else if (view == "weather") {

            pageTitle.innerHTML = "Weather";

            pageSubtitle.innerHTML = "Check weather forecasts";

        }

        else if (view == "long-weekends") {

            pageTitle.innerHTML = "Long Weekends";

            pageSubtitle.innerHTML = "Find the perfect long weekend";

        }

        else if (view == "currency") {

            pageTitle.innerHTML = "Currency";

            pageSubtitle.innerHTML = "Convert between world currencies";

        }

        else if (view == "sun-times") {

            pageTitle.innerHTML = "Sun Times";

            pageSubtitle.innerHTML = "Check sunrise and sunset times";

        }

        else if (view == "my-plans") {

            pageTitle.innerHTML = "My Plans";

            pageSubtitle.innerHTML = "Your saved travel plans";

        }

    });

}

}
displaTabs()
document.querySelectorAll(".empty-state").forEach(btn => {

    btn.addEventListener("click", () => {

        document.querySelector('[data-view="dashboard"]').click();

    });

});

function updateDateTime() {
    const now = new Date();

    const options = { 
        weekday: 'short', 
        month: 'short', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit', 
        hour12: true 
    };

    const formattedDate = now.toLocaleString('en-US', options);

    const dateTimeElement = document.getElementById("current-datetime");
    if (dateTimeElement) {
        dateTimeElement.textContent = formattedDate;
    }
}

updateDateTime();

setInterval(updateDateTime, 60000);
// end of navs tabs

const myPlansManager = new MyPlansManager();
updatePlansCounter()
myPlansManager.renderMyPlans();


function updateURL(view) {

    history.pushState({}, "", location.pathname + "#/" + view);}



// Show information about country
async function getCitites(countryCode) {

    try {

        let response = await fetch(

            `https://api.restcountries.com/countries/v5/codes.alpha_2/${countryCode}`,

            {

                headers: {

                    Authorization: "Bearer rc_live_ea0352bd1c484ba68a49521247f0c66a"

                }

            }

        );

        if (!response.ok) {

            throw new Error("Failed to fetch country");

        }

        let result = await response.json();

        const country = result.data.objects[0];

        renderCountryInfo(country);

    } catch (error) {

        console.error(error);

    }

}


function renderCountryInfo(country) {

    // Flag
    document.querySelector(".dashboard-country-flag").src =
        country.flag.url_png;

    document.querySelector(".dashboard-country-flag").alt =
        country.names.common;

    // Name
    document.querySelector(".dashboard-country-title h3").textContent =
        country.names.common;

    // Official Name
    document.querySelector(".official-name").textContent =
        country.names.official;

    // Region
    document.querySelector(".region").innerHTML =
        `<i class="fa-solid fa-location-dot"></i>
        ${country.region} • ${country.subregion}`;

    const details = document.querySelectorAll(".dashboard-country-detail .value");

    // Capital
    details[0].textContent =
        country.capitals[0].name;

    // Population
    details[1].textContent =
        country.population.toLocaleString();

    // Area
    details[2].textContent =
        `${country.area.kilometers.toLocaleString()} km²`;

    // Continent
    details[3].textContent =
        country.continents.join(", ");

    // Calling Code
    details[4].textContent =
        "+" + country.calling_codes[0];

    // Driving Side
    details[5].textContent =
        country.cars.driving_side;

    // Week Starts
    details[6].textContent =
        country.date.start_of_week;

    // Currency
    document.querySelectorAll(".dashboard-country-extra .extra-tags")[0].innerHTML =
        country.currencies.map(currency => `
            <span class="extra-tag">
                ${currency.name} (${currency.code} ${currency.symbol})
            </span>
        `).join("");

    // Languages
    document.querySelectorAll(".dashboard-country-extra .extra-tags")[1].innerHTML =
        country.languages.map(language => `
            <span class="extra-tag">
                ${language.name}
            </span>
        `).join("");

    // Borders
    document.querySelectorAll(".dashboard-country-extra .extra-tags")[2].innerHTML =
        country.borders.map(border => `
            <span class="extra-tag border-tag">
                ${border}
            </span>
        `).join("");

    // Google Maps
    document.querySelector(".btn-map-link").href =
        country.links.google_maps;
        
 updateCountryTime(country.timezones[0]);
}
let countryClock = null;

function updateCountryTime(offset) {

    if (countryClock) {

        clearInterval(countryClock);

    }

    function updateClock() {

        let now = new Date();

        let sign = offset.includes("-") ? -1 : 1;

        let hours = parseInt(offset.slice(4, 6));

        let minutes = parseInt(offset.slice(7, 9));

        let utc =

            now.getTime() +

            now.getTimezoneOffset() * 60000;

        let countryTime =

            new Date(

                utc +

                sign *

                ((hours * 60 + minutes) * 60000)

            );

        document.getElementById("country-local-time").textContent =

            countryTime.toLocaleTimeString("en-US", {

                hour: "2-digit",

                minute: "2-digit",

                second: "2-digit",

                hour12: true

            });

    }

    updateClock();

    countryClock = setInterval(updateClock, 1000);

}
function showCountryInfo() {

    document.querySelector(".country-info-placeholder").style.display = "none";

    document.querySelector("#dashboard-country-info").style.display = "block";

}

function showCountryEmptyState() {

    document.querySelector(".country-info-placeholder").style.display = "flex";

    document.querySelector("#dashboard-country-info").style.display = "none";

}

 showCountryEmptyState()
//  End of showwing information about country
document.addEventListener("DOMContentLoaded", () => {
    const menuBtn = document.querySelector("#mobile-menu-btn"); 
    const sidebarEl = document.querySelector("#sidebar");

    if (menuBtn && sidebarEl) {
        const sidebarController = new SidebarController(menuBtn, sidebarEl);
        console.log("Sidebar is working perfectly!");
    } else {
        console.error("Could not find mobile-menu-btn or sidebar elements!");
    }
});
class SidebarController {
    constructor(toggleBtn, sidebarElement, overlayElement = null) {
        this.toggleBtn = toggleBtn;
        this.sidebar = sidebarElement;
        this.overlay = overlayElement; 

        this.initEvents();
    }

    initEvents() {
        if (this.toggleBtn && this.sidebar) {
            this.toggleBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                this.toggleSidebar();
            });
        }

        document.addEventListener("click", (e) => {
            if (
                this.sidebar.classList.contains("open") &&
                !this.sidebar.contains(e.target) &&
                !this.toggleBtn.contains(e.target)
            ) {
                this.closeSidebar();
            }
        });

        const navItems = this.sidebar.querySelectorAll(".nav-item");
        navItems.forEach(item => {
            item.addEventListener("click", () => {
                if (window.innerWidth <= 768) {
                    this.closeSidebar();
                }
            });
        });
    }

    toggleSidebar() {
        const isOpen = this.sidebar.classList.contains("open");
        if (isOpen) {
            this.closeSidebar();
        } else {
            this.openSidebar();
        }
    }

    openSidebar() {
        this.sidebar.classList.add("open");
        this.toggleBtn.classList.add("active");
        if (this.overlay) this.overlay.classList.add("active");
    }

    closeSidebar() {
        this.sidebar.classList.remove("open");
        this.toggleBtn.classList.remove("active");
        if (this.overlay) this.overlay.classList.remove("active");
    }
    
}