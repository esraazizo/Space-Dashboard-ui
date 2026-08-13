// WRITE YOUR JS CODE HERE
/* SELECT & DECLARE ELEMENTS */
/*part 1 Today in Space */
const allLinks = document.querySelectorAll("nav a");
const allSections = document.querySelectorAll("section");
let apodDateText = document.getElementById("apod-date");
let apodTitle = document.getElementById("apod-title");
let apodDateDetail = document.getElementById("apod-date-detail");
let apodExplanation = document.getElementById("apod-explanation");
let apodDateInfo = document.getElementById("apod-date-info");
let apodMediaType = document.getElementById("apod-media-type");
let apodCopyright = document.getElementById("apod-copyright");
let dateShow = document.getElementById("date-show");
let apodLoading = document.getElementById("apod-loading");
let apodImage = document.getElementById("apod-image");
let apodDateInput = document.getElementById("apod-date-input"); //INPUT
let loadDateBtn = document.getElementById("load-date-btn"); //BTN LOAD
let todayApodBtn = document.getElementById("today-apod-btn"); //BTN TODAY
let apodHdBtn = document.getElementById("apod-hd-btn");
/*part 2 launches*/
let featuredLaunch = document.getElementById("featured-launch");
let launchesGrid = document.getElementById("launches-grid");
const planetsGrid = document.getElementById("planets-grid");
let arrtemp = [];
/*part 3 planets*/
let planetDetailImage = document.getElementById("planet-detail-image");
let planetDetailName = document.getElementById("planet-detail-name");
let planetDetailDescription = document.getElementById(
  "planet-detail-description",
);
let planetDistance = document.getElementById("planet-distance");
let planetRadius = document.getElementById("planet-radius");
let planetMass = document.getElementById("planet-mass");
let planetDensity = document.getElementById("planet-density");
let planetOrbitalPeriod = document.getElementById("planet-orbital-period");
let planetRotation = document.getElementById("planet-rotation");
let planetMoons = document.getElementById("planet-moons");
let planetGravity = document.getElementById("planet-gravity");
let planetDiscoverer = document.getElementById("planet-discoverer");
let planetDiscoveryDate = document.getElementById("planet-discovery-date");
let planetBodyType = document.getElementById("planet-body-type");
let planetVolume = document.getElementById("planet-volume");
let planetPerihelion = document.getElementById("planet-perihelion");
let planetAphelion = document.getElementById("planet-aphelion");
let planeteEccentricity = document.getElementById("planet-eccentricity");
let planetInclination = document.getElementById("planet-inclination");
let planetAxialTilt = document.getElementById("planet-axial-tilt");
let planetTemp = document.getElementById("planet-temp");
let planetEscape = document.getElementById("planet-escape");
let massLi = document.getElementById("mass-li");
let gravityLi = document.getElementById("gravity-li");
let densityLi = document.getElementById("density-li");
let axialTiltlLi = document.getElementById("axial-tilt-li");
// --------------------------------------------------------------------------------
/*part 1 Today in Space */
/* get today data */
const optionsLong = { month: "long", day: "numeric", year: "numeric" };
const optionshort = { month: "short", day: "numeric", year: "numeric" };
let myDateshort = new Date().toLocaleDateString("en-US", optionshort);
let dateToday = new Date().toISOString().split("T")[0];
dateShow.innerHTML = myDateshort;

/* toggle between sections $add actvie section*/

allLinks.forEach((link) => {
  link.addEventListener("click", function () {
    allLinks.forEach((l) => {
      l.classList.remove("bg-blue-500/10" ,"text-blue-400");
      l.classList.add("hover:bg-slate-800" , "text-slate-300"); 
    });

    this.classList.remove("hover:bg-slate-800" ,"text-slate-300");
    this.classList.add("bg-blue-500/10" ,"text-blue-400");

    allSections.forEach((section) => {
      section.classList.add("hidden");
    });

    document.getElementById(link.getAttribute("data-section")).classList.remove("hidden");
  });
});

/* helper functions */
function formatedDate(d) {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function setMaxDate() {
  const today = formatedDate(new Date());
  apodDateInput.max = today;
  apodDateInput.value = today;
}
setMaxDate();

function formatApiDate(apiDate) {
  const [year, month, day] = apiDate.split("-");
  const dateObj = new Date(year, month - 1, day);
  return dateObj.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

async function getDataToday(d) {
  const apiKey = "VeYlhrb2G6r5Ba6LuflmvoVCt5dpgzhmJgF0mvsF";

  apodImage.classList.add("hidden");
  apodLoading.classList.remove("hidden");
  //   dateShow.innerHTML = myDateshort;
  apodDateText.innerHTML = `Astronomy Picture of the Day - loading ...`;
  apodTitle.innerHTML = "loading ...";
  apodDateDetail.innerHTML = `<i class="far fa-calendar mr-2"></i> loading ...`;
  apodExplanation.innerHTML = "loading ...";
  apodDateInfo.innerHTML = "loading Date ...";
  apodMediaType.innerHTML = "loading ...";

  try {
    let res = await fetch(
      `https://api.nasa.gov/planetary/apod?api_key=${apiKey}&date=${d}`,
    );
    if (!res.ok) {
      throw new Error(`NASA Server Error: ${res.status}`);
    }
    let mydata = await res.json();
    // console.log(mydata);
    displayDataToday(mydata);
  } catch (error) {
    console.error("Could not fetch APOD data:", error.message);
    apodImage.src = "./assets/images/SunFlowers_NSO_1901.jpg";
    alert("NASA service is temporarily down. Please try again later.");
  } finally {
    apodLoading.classList.add("hidden");
    apodImage.classList.remove("hidden");
  }
}

function displayDataToday(x) {
  apodDateText.innerHTML = `Astronomy Picture of the Day - ${formatApiDate(x.date)}`;
  apodTitle.innerHTML = x.title;
  apodDateDetail.innerHTML = `<i class="far fa-calendar mr-2"></i> ${formatApiDate(x.date)}`;
  apodExplanation.innerHTML = x.explanation;
  apodDateInfo.innerHTML = formatApiDate(x.date);
  apodMediaType.innerHTML = x.media_type;
  apodImage.src = x.url;
  apodHdBtn.onclick = function () {
    if (x.hdurl) {
      window.open(x.hdurl, "_blank");
    } else {
      window.open(x.url, "_blank");
    }
  };
}
getDataToday(dateToday);
todayApodBtn.addEventListener("click", function () {
  getDataToday(dateToday);
});
loadDateBtn.addEventListener("click", function () {
  getDataToday(apodDateInput.value);
});
apodDateInput.addEventListener("change", function () {
  const inputDate = this.value;
  if (inputDate) {
    const dateObj = new Date(inputDate);
    const formattedDate = dateObj.toLocaleDateString("en-US", optionshort);
    dateShow.textContent = formattedDate;
  }
});

// ---------------------------------------------------------------

/*get launches*/

async function getLaunches() {
  try {
    let res = await fetch(
      `https://lldev.thespacedevs.com/2.3.0/launches/upcoming`,
    );
    if (!res.ok) {
      throw new Error(`launches Error: ${res.status}`);
    }
    let mylaunch = await res.json();
    // console.log(mylaunch.results);
    // console.log(mylaunch.results[0]);
    displayLaunches(mylaunch);
    /* helper fun */

    const netDate = new Date(mylaunch.results[0].net);
    const formattedDate = netDate.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
    const formattedTime =
      netDate.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true, // Ensures AM/PM format
        timeZone: "UTC",
      }) + " UTC";
    const launchMs = netDate.getTime();
    const currentMs = new Date().getTime();
    const differenceMs = launchMs - currentMs;
    let daysUntilLaunch = parseInt(differenceMs / 86400000);
    if (daysUntilLaunch < 0) {
      daysUntilLaunch = 0;
    }

    let imgSrc = mylaunch.results[0]?.image?.image_url;

    if (!imgSrc || imgSrc.includes("digitaloceanspaces.com")) {
      imgSrc = "./assets/images/launch-placeholder.png";
    }

    featuredLaunch.innerHTML = `
   <div
    class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all">
    <div
    class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
    ></div>
    <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
    <div class="flex flex-col justify-between">
        <div>
        <div class="flex items-center gap-3 mb-4">
            <span
            class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2"
            >
            <i class="fas fa-star"></i>
            Featured Launch
            </span>
            <span
            class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold"
            >
            ${mylaunch.results[0].status.abbrev}
            </span>
        </div>
        <h3 class="text-3xl font-bold mb-3 leading-tight">
            ${mylaunch.results[0].name}
        </h3>
        <div
            class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400"
        >
            <div class="flex items-center gap-2">
            <i class="fas fa-building"></i>
            <span>${mylaunch.results[0].launch_service_provider.name}</span>
            </div>
            <div class="flex items-center gap-2">
            <i class="fas fa-rocket"></i>
            <span>${mylaunch.results[0].rocket.configuration.name}</span>
            </div>
        </div>
        <div
            class="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6"
        >
            <i class="fas fa-clock text-2xl text-blue-400"></i>
            <div>
            <p class="text-2xl font-bold text-blue-400">${daysUntilLaunch}
            </p>
            <p class="text-xs text-slate-400">Days Until Launch</p>
            </div>
        </div>
        <div class="grid xl:grid-cols-2 gap-4 mb-6">
            <div class="bg-slate-900/50 rounded-xl p-4">
            <p
                class="text-xs text-slate-400 mb-1 flex items-center gap-2"
            >
                <i class="fas fa-calendar"></i>
                Launch Date
            </p>
            <p class="font-semibold">${formattedDate}</p>
            </div>
            <div class="bg-slate-900/50 rounded-xl p-4">
            <p
                class="text-xs text-slate-400 mb-1 flex items-center gap-2"
            >
                <i class="fas fa-clock"></i>
                Launch Time
            </p>
            <p class="font-semibold">${formattedTime}</p>
            </div>
            <div class="bg-slate-900/50 rounded-xl p-4">
            <p
                class="text-xs text-slate-400 mb-1 flex items-center gap-2"
            >
                <i class="fas fa-map-marker-alt"></i>
                Location
            </p>
            <p class="font-semibold text-sm">
            ${mylaunch.results[0].pad.url ? mylaunch.results[0].pad.location.name : "Unknown Pad"}
            </p>
            </div>
            <div class="bg-slate-900/50 rounded-xl p-4">
            <p
                class="text-xs text-slate-400 mb-1 flex items-center gap-2"
            >
                <i class="fas fa-globe"></i>
                Country
            </p>
            <p class="font-semibold">
              ${mylaunch.results[0].pad.country.name || "Unknown Country"}
            </p>

            </div>
        </div>
        <p class="text-slate-300 leading-relaxed mb-6">
            ${mylaunch.results[0].mission.description}
        </p>
        </div>
        <div class="flex flex-col md:flex-row gap-3">
        <button
            class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2"
        >
            <i class="fas fa-info-circle"></i>
            View Full Details
        </button>
        <div class="icons self-end md:self-center">
            <button
            class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
            >
            <i class="far fa-heart"></i>
            </button>
            <button
            class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
            >
            <i class="fas fa-bell"></i>
            </button>
        </div>
        </div>
    </div>
    <div class="relative">
        <div
        class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50"
        >
        <!-- Placeholder image/icon since we can't load external images reliably without correct URLs -->
        
        <img src="${imgSrc}" alt="${mylaunch.results[0].name}" class="w-full h-full object-cover min-h-[400px]" />       
        
        <div
            class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"
        ></div>
        </div>
    </div>
    </div>
</div>
  `;

    // displayLaunches(mydata);
  } catch (error) {
    console.error("Could not fetch Launches data:", error.message);
    alert("Please try again later.");
  } finally {
  }
}

getLaunches();

function displayLaunches(launches) {
  let temp = ``;
  //   console.log(launches.results);

  for (let i = 1; i < launches.results.length; i++) {
    // let imgSrc = launches.results[i]?.image?.image_url;
    //     if (!imgSrc || imgSrc.includes("lldev")) {
    //       imgSrc = "./assets/images/launch-placeholder.png";
    //     }

    // console.log(`Card ${i} final image source:`, imgSrc);

    let netDate = new Date(launches.results[i].net);
    let formattedDate = netDate.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
    let formattedTime =
      netDate.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true, // Ensures AM/PM format
        timeZone: "UTC",
      }) + " UTC";
    temp += `<div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer" >
              <div class="relative h-48 bg-slate-900/50 flex items-center justify-center" >
            <img  src="${launches.results[i]?.image?.image_url || "./assets/images/launch-placeholder.png"}" onload="if(this.naturalWidth === 0 || this.naturalHeight === 0){ this.src='./assets/images/launch-placeholder.png'; }"
  onerror="this.src='./assets/images/launch-placeholder.png';" alt=
  "${launches.results[i].name}" class="w-full h-full object-cover" />
                <div class="absolute top-3 right-3">
                  <span
                    class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                  >
                    ${launches.results[i].status.abbrev}
                  </span>
                </div>
              </div>
              <div class="p-5">
                <div class="mb-3">
                  <h4
                    class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                  >
                    ${launches.results[i].name}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                    ${launches.results[i].launch_service_provider.name}
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300">${formattedDate}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300">${formattedTime}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">${launches.results[i].rocket.configuration.name}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1">
                     ${launches.results[i].pad.url ? launches.results[i].pad.location.name : "Unknown Pad"}
                    </span>
                  </div>
                </div>
                <div
                  class="flex items-center gap-2 pt-4 border-t border-slate-700"
                >
                  <button
                    class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                  >
                    Details
                  </button>
                  <button
                    class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
            </div>`;
  }
  launchesGrid.innerHTML = temp;
}

// ---------------------------------------------------------------------

/*part 3 allplanets*/

async function getAllPLanets() {
  try {
    let res = await fetch(
      `https://solar-system-opendata-proxy.vercel.app/api/planets`,
    );
    if (!res.ok) {
      throw new Error(`planets Error: ${res.status}`);
    }
    let myplanets = await res.json();
    // console.log(myplanets.bodies[0]);
    arrtemp = myplanets.bodies;
    populateComparisonTable();
    displayPlanets(myplanets.bodies);
  } catch (error) {
    console.error("Could not fetch planets data:", error.message);
    alert("Please try again later.");
  }
}

getAllPLanets();

function displayPlanets(planet) {
  let temp = "";
  for (let i = 0; i < planet.length; i++) {
    temp += `<div onclick="displayTargetPlanet(${i})"
              class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group"
              data-planet-id="${planet[i].id}"
              style="--planet-color: #eab308"
              onmouseover="this.style.borderColor='#eab30880'"
              onmouseout="this.style.borderColor='#334155'"
            >
              <div class="relative mb-3 h-24 flex items-center justify-center">
                <img
                  class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
                  src="${planet[i].image}"
                  alt="${planet[i].englishName}"
                />
              </div>
              <h4 class="font-semibold text-center text-sm">${planet[i].englishName}</h4>
              <p class="text-xs text-slate-400 text-center">
               ${(planet[i].semimajorAxis / 149597870.7).toFixed(2)} AU
              </p>
            </div>`;
  }
  planetsGrid.innerHTML = temp;
  displayTargetPlanet(6);
}

function displayTargetPlanet(i) {
  planetDetailImage.setAttribute("src", `${arrtemp[i].image}`);
  planetDetailName.innerHTML = arrtemp[i].englishName;
  planetDetailDescription.innerHTML = arrtemp[i].description;
  /* calculations */
  let formatMillions = (val) =>
    val ? `${(val / 1000000).toFixed(1)}M km` : "N/A";
  let massString = `${arrtemp[i].mass.massValue} × 10^${arrtemp[i].mass.massExponent} kg`;
  let gravityString = `${arrtemp[i].gravity.toFixed(2)} m/s²`;
  let densityString = `${arrtemp[i].density.toFixed(4)} g/cm³`;
  let axialTiltString = `${arrtemp[i].axialTilt}°`;
  planetDistance.innerHTML = formatMillions(arrtemp[i].semimajorAxis);
  planetRadius.innerHTML = `${Math.round(arrtemp[i].meanRadius)} km`;
  planetMass.innerHTML = massString;
  planetDensity.innerHTML = `${arrtemp[i].density.toFixed(2)} g/cm³`;
  planetOrbitalPeriod.innerHTML = `${arrtemp[i].sideralOrbit.toFixed(2)} days`;
  planetRotation.innerHTML = `${arrtemp[i].sideralRotation.toFixed(2)} hours`;
  planetMoons.innerHTML = arrtemp[i].moons ? arrtemp[i].moons.length : 0;
  planetGravity.innerHTML = `${arrtemp[i].gravity.toFixed(2)} m/s²`;
  planetDiscoverer.innerHTML =
    arrtemp[i].discoveredBy || "Known since antiquity";
  planetDiscoveryDate.innerHTML = arrtemp[i].discoveryDate || "Ancient times";
  planetBodyType.innerHTML = arrtemp[i].bodyType || "N/A";
  planetVolume.innerHTML = `${arrtemp[i].vol.volValue} × 10^${arrtemp[i].vol.volExponent} km³`;
  // 5. Quick Facts List Items (Sidebar Middle)
  massLi.innerHTML = `Mass: ${massString}`;
  gravityLi.innerHTML = `Surface gravity: ${gravityString}`;
  densityLi.innerHTML = `Density: ${densityString}`;
  axialTiltlLi.innerHTML = `Axial tilt: ${axialTiltString}`;
  planetPerihelion.innerHTML = formatMillions(arrtemp[i].perihelion);
  planetAphelion.innerHTML = formatMillions(arrtemp[i].aphelion);
  planeteEccentricity.innerHTML =
    arrtemp[i].eccentricity !== undefined
      ? arrtemp[i].eccentricity.toFixed(5)
      : "N/A";
  planetInclination.innerHTML = arrtemp[i].inclination
    ? `${arrtemp[i].inclination}°`
    : "N/A";
  planetAxialTilt.innerHTML = arrtemp[i].axialTilt
    ? `${arrtemp[i].axialTilt.toFixed(2)}°`
    : "N/A";
  planetTemp.innerHTML = arrtemp[i].avgTemp ? `${arrtemp[i].avgTemp}°C` : "N/A";
  planetEscape.innerHTML = `${(arrtemp[i].escape / 1000).toFixed(2)} km/s`;
  planetEscape.innerHTML = `${(arrtemp[i].escape / 1000).toFixed(2)} km/s`;
}

/* table comparison */

function populateComparisonTable() {
  const tableBody = document.getElementById("planet-comparison-tbody");
  // if (!tableBody || !arrtemp || arrtemp.length === 0) return;

  const EARTH_MASS = 5.97237e24;
  let rowsHtml = "";
  for (let i = 0; i < arrtemp.length; i++) {
    const p = arrtemp[i];
    if (p.isPlanet !== true) continue;
    const colorMap = {
      mercurio: "#eab308", venus: "#f97316", terre: "#3b82f6", mars: "#ef4444",
      jupiter: "#f97316", saturne: "#eab308", uranus: "#06b6d4", neptune: "#2563eb"
    };
    const indicatorColor = colorMap[p.id] || "#94a3b8";

    const pType = p.type || "Terrestrial";
    let bgColor = "rgba(249, 115, 22, 0.5)"; 
    let textColor = "#fed7aa";                 
    if (pType === "Gas Giant") {
      bgColor = "rgba(234, 179, 8, 0.5)";   
      textColor = "#fef08a";                
    } else if (pType === "Ice Giant") {
      bgColor = "rgba(6, 182, 212, 0.5)";   
      textColor = "#cffafe";                
    }

    const distanceAU = p.semimajorAxis ? (p.semimajorAxis / 149597870.7).toFixed(2) : "0.00";
    const diameter = p.meanRadius ? Math.round(p.meanRadius * 2).toLocaleString() : "N/A";
    const moonsCount = p.moons ? p.moons.length : 0;
    
    let relativeMass = "N/A";
    if (p.mass) {
      const totalMass = p.mass.massValue * Math.pow(10, p.mass.massExponent);
      relativeMass = Number((totalMass / EARTH_MASS).toFixed(3)).toString();
    }

    let orbitalPeriod = "N/A";
    if (p.sideralOrbit) {
      orbitalPeriod = p.sideralOrbit < 365 
        ? `${Math.round(p.sideralOrbit)} days` 
        : `${(p.sideralOrbit / 365.256).toFixed(1)} years`;
    }

    rowsHtml += `
      <tr class="hover:bg-slate-800/30 transition-colors">
        <td class="px-4 md:px-6 py-3 md:py-4 sticky left-0 bg-slate-900 z-10">
          <div class="flex items-center space-x-2 md:space-x-3">
            <div class="w-6 h-6 md:w-8 md:h-8 rounded-full flex-shrink-0" style="background-color: ${indicatorColor}"></div>
            <span class="font-semibold text-sm md:text-base whitespace-nowrap text-white">${p.englishName}</span>
          </div>
        </td>
        <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">${distanceAU}</td>
        <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">${diameter}</td>
        <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">${relativeMass}</td>
        <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">${orbitalPeriod}</td>
        <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">${moonsCount}</td>
        <td class="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap">
          <span class="px-2 py-1 rounded text-xs" style="background-color: ${bgColor}; color: ${textColor}; font-weight: 500;">
            ${pType}
        </td>
      </tr>
    `;
  }

  tableBody.innerHTML = rowsHtml;
}



