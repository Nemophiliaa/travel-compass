// Get Location Container & Favorite Place Container
const locationContainer = document.getElementById('locationContainer');
const favoritePlaceContainer = document.getElementById('favoritePlaceContainer'); 

// Get Compass Image
const compassImage = document.getElementById('compassImage'); 

// Get All Buttons 
const getLocationBtn  = document.getElementById('getLocationBtn');
const addFavoritePlaceBtn = document.getElementById('addFavoritePlaceBtn'); 


// Create Fetch Data 
const fetchData = async (lat,lon) => {
  try {
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${yourApiKey}&units=metric`); 
    if(!res.ok) throw new Error(`Failed To Fetch ${res.status} , ${res.statusText}`);
    const data = await res.json(); 
    console.log(data)
    return data || null; 
  }catch (err) {
    console.error(`error : ${err}`);
    return null;  
  }
}

// Create Location Empty Message 
const checkLocationEmptyMessage = () => {
  const emptyMessage = document.querySelector('.location-empty-message');
  // check specifically for generated location cards
  const hasLocationCards = locationContainer.querySelectorAll('.location-card').length > 0;
  if(!hasLocationCards) {
    if(!emptyMessage) {
      const emptyMessage = document.createElement('div');
      emptyMessage.className = `location-empty-message mx-auto my-10`; 
            
      emptyMessage.innerHTML = 
      `
      <header class="p-5 flex justify-center items-center"> 
        <!-- Icon --> 
        <div class="h-20 w-20 flex items-center justify-center bg-[#E4EDF1] text-slate-500 p-5 rounded-full text-4xl"> 
          <i class="fa-solid fa-location-arrow"></i> 
        </div> 
      </header> 
      <div>
        <p class="text-slate-500 text-center text-lg">Click the button above to get your current location</p>  
      </div> 
      `
      ;

      locationContainer.appendChild(emptyMessage); 
    }
  } else {
    emptyMessage?.remove(); 
  }
}

// Create check Favorite Place Empty Message 
const checkFavoritePlaceEmptyMessage = () => {
  const emptyMessage = document.querySelector('.favorite-place-empty-message');
  // check specifically for generated favorite cards
  const hasFavoriteCards = favoritePlaceContainer.querySelectorAll('.favorite-card').length > 0;
  if(!hasFavoriteCards) {
    favoritePlaceContainer.classList.add('bg-[#FDFDFC]', 'shadow-sm');
    if(!emptyMessage) {
      const emptyMessage = document.createElement('p');
      emptyMessage.textContent = `No favorite places yet. Add your first destination above! ✨`; 
      emptyMessage.className =  `favorite-place-empty-message text-slate-500 text-lg text-center my-5.5`; 

      favoritePlaceContainer.appendChild(emptyMessage); 
    }
  } else {
    emptyMessage?.remove(); 
    favoritePlaceContainer.classList.remove('bg-[#FDFDFC]', 'shadow-sm'); 
  }
}

// Create Check Empty Input 
const addFavoritePlace = () => {
  const fPlace = document.getElementById('fPlace'); 
  if (!fPlace.checkValidity()) {
    if (fPlace.validity.valueMissing) {
      Swal.fire({
        icon : `error`,
        title : `Plece Enter Place Name!` ,
        toast : true, 
        showConfirmButton : false, 
        timer : 2000, 
        position : `bottom-right`, 
        showClass : {
          popup : 
          ` 
          animate__animated 
          animate__fadeInUp
          animate__faster
          `
        }, 
        hideClass : {
          popup : 
          `
          animate__animated 
          animate__fadeOutDown 
          animate__faster
          `
        }

      })
    }

    console.log(fPlace.validationMessage); 
  } else {
    // Get Favorite Place Name 
    const placeName = fPlace.value.trim(); 

    // Generate Card 
    generateFavoriteCard(placeName); 

    // Get Array Form Locale Storage If Data Does Not Exist Create New Array 
    const favoritePlace = JSON.parse(localStorage.getItem('favoritePlace')) || []; 

    // Push new Place To array 
    favoritePlace.push(placeName);

    // Set Item 
    localStorage.setItem('favoritePlace', JSON.stringify(favoritePlace)); 

    // Reset Input 
    fPlace.value = ``; 

    // Check Empty Message 
    checkFavoritePlaceEmptyMessage(); 
    
    // Alert 
    Swal.fire({
      icon : `success`,
      title : `Added "${placeName}" To Favorites!` ,
      toast  : true, 
      showConfirmButton : false , 
      timer : 2000 , 
      position : `bottom-right`,
      showClass : {
        popup : 
        `
        animate__animated 
        animate__fadeInUp 
        animate__faster
        `
      }, 
      hideClass : {
        popup : 
        `
        animate__animated 
        animate__fadeOutDown 
        animate__faster 
        `
      }
    })
  }
};

// Load Animation 
const showLoadAnimation = () => {
  const spinner = document.createElement('div');
  spinner.className = `
    animate__animated animate__fadeIn spinner 
    flex flex-col justify-center items-center gap-4 my-10
  `;

  spinner.innerHTML = `
    <!-- Spinner Circle -->
    <div class="h-16 w-16 rounded-full border-4 border-[#32B3B6]/30 border-t-[#32B3B6] animate-spin"></div>

    <!-- Text -->
    <p class="text-[#32B3B6] font-medium text-lg tracking-wide">
      Finding Your Location...
    </p>
  `;

  locationContainer.appendChild(spinner);
};

const hideLoadAnimation = () => {   
    const spinner = document.querySelector('.spinner'); 
    if(spinner) {
        spinner.classList.remove('animate__fadeIn'); 
        spinner.classList.add('animate__fadeOut');
        
        spinner.addEventListener('animationend' , () => {
            spinner?.remove(); 
        }); 
    }
}


// Generate Card 
const generateCard = (position) => {
  // Hapus card lama
  locationContainer.innerHTML = "";

  const card = document.createElement('div'); 
  card.className = `
    location-card bg-white shadow-md rounded-xl p-6 
    transition transform hover:scale-[1.02] hover:shadow-lg
    max-w-md mx-auto w-full cursor-pointer
  `;

  card.innerHTML = `
    <!-- Header -->
    <header class="flex items-center gap-4 mb-4">
      <!-- Icon -->
      <div class="flex items-center justify-center w-12 h-12 rounded-full bg-[#77D0C8]/20 text-[#77D0C8] text-xl">
        <i class="fa-solid fa-location-dot"></i>
      </div>
      <!-- Location Info -->
      <div>
        <h1 class="font-serif font-semibold text-lg text-slate-800">${position.name}</h1>
        <p class="text-slate-500 text-sm">${position.coord.lat}, ${position.coord.lon}</p>
      </div>
    </header>

    <!-- Divider -->
    <div class="border-t border-slate-200 my-4"></div>

    <!-- Footer -->
    <footer class="flex justify-between items-center">
      <!-- Weather Left -->
      <div class="flex items-center gap-3">
        <div class="text-4xl">☁️</div>
        <div>
          <h1 class="font-serif font-medium text-2xl text-slate-800">${position.main.temp}°C</h1>
          <p class="text-slate-500 text-sm">${position.weather[0].main}</p>
        </div>
      </div>

      <!-- Weather Right -->
      <div class="text-right text-slate-500 text-sm space-y-1">
        <p>💧 Humidity: ${position.main.humidity}%</p>
        <p>🌡️ ${position.weather[0].description}</p>
      </div>
    </footer>
  `;

  locationContainer.appendChild(card); 
};

// Generate Favorite Place Card 
const generateFavoriteCard = (place) => {
  const card = document.createElement('div');
  card.className = `
    favorite-card animate__animated animate__fadeInUp animate__faster 
    rounded-xl bg-[#FDFDFC] p-5 shadow-md 
    hover:shadow-[#32B3B6]/35 duration-200 transition-all 
    flex justify-between
  `; 

  card.innerHTML = `
    <!-- Name --> 
    <div class="flex gap-1.5 items-center"> 
      <!-- Icon --> 
      <div class="w-10 h-10 flex items-center justify-center text-xl bg-[#F09475]/35 text-[#F09475] rounded-full">
        <i class="fa-solid fa-location-dot"></i>
      </div> 
      <h1 class="text-xl">${place}</h1> 
    </div>
    
    <!-- Buttons --> 
    <div class="flex gap-1.5">
      <button id="seeRouteBtn" type="button" 
        class="flex justify-center items-center text-center gap-1.5 px-5 py-1.5 
        bg-linear-to-r from-[#2FB6AF] via-[#32B3B6] to-[#38AFC2] 
        text-slate-100 font-semibold w-fit rounded-full cursor-pointer 
        hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300 mx-auto">
         <i class="fa-solid fa-arrow-pointer"></i>
         See Route
      </button>

      <button type="button" 
        class="delete-button h-10 w-10 rounded-xl cursor-po p-5 flex items-center outline-none justify-center 
        text-slate-500 hover:bg-red-500/15 hover:text-red-500 duration-200 transition-all">
        <i class="fa-regular fa-trash-can"></i> 
      </button> 
    </div> 
  `;

  favoritePlaceContainer.appendChild(card); 

  // See Route Button (future use)
  const seeRouteBtn = card.querySelector('#seeRouteBtn');
  seeRouteBtn.addEventListener('click', (e) => {
    e.preventDefault();
    // nanti bisa tambahin navigasi ke Google Maps
    navigator.geolocation.getCurrentPosition(pos => {
      const lat = pos.coords.latitude; 
      const lon = pos.coords.longitude; 

      const mapsUrl = `https://www.google.com/maps/dir/${lat},${lon}/${encodeURIComponent(place)}`;

      window.open(mapsUrl, '_blank');

      history.pushState({route : mapsUrl} , "See Route" , mapsUrl); 
    })
        
  });

  // Delete Button Function 
  const deleteBtn = card.querySelector('.delete-button');
  deleteBtn.addEventListener('click', (e) => {
    e.preventDefault(); 

    card.classList.remove('animate__fadeInUp'); 
    card.classList.add('animate__fadeOut'); 

    card.addEventListener('animationend', () => {
      card?.remove();
      
      let favoritePlace  = JSON.parse(localStorage.getItem('favoritePlace')) || [];

      favoritePlace = favoritePlace.filter(p => p !== place);

      localStorage.setItem('favoritePlace', JSON.stringify(favoritePlace));

      // Check Empty Message
      checkFavoritePlaceEmptyMessage(); 

      // Alert 
      Swal.fire({
        icon : `success`, 
        title : `Remove "${place}" From Favorites!`, 
        toast : true, 
        showConfirmButton : false, 
        timer : 2000, 
        position : 'bottom-right', 
        showClass : {
          popup : `
            animate__animated 
            animate__fadeInUp 
            animate__faster
          `
        }, 
        hideClass : {
          popup : `
            animate__animated 
            animate__fadeOutDown 
            animate__faster
          `
        }
      });
    }); 
  });  
};

// Succes Callback 
const succsesCallback = async (pos) => { 
    const lat = pos.coords.latitude; 
    const lon = pos.coords.longitude; 

    // Empty Location Container 
    locationContainer.innerHTML = ``; 

    // Load Animation 
    compassImage.classList.add('animate-spin');
    showLoadAnimation(); 

    // Wait Load Animation 
    await new Promise(requestAnimationFrame); 

    // Fetch Data
    const data = await fetchData(lat,lon); 

    // Hide Animation 
    hideLoadAnimation(); 
    compassImage.classList.remove('animate-spin'); 

    // Check Empty Message
    checkLocationEmptyMessage();
    
    // Generate Card 
    generateCard(data); 

    // Save Location Data To Locale Storage
    localStorage.setItem('lastLocationData' , JSON.stringify(data));

    // Alert
    Swal.fire({
           title : `Location Found!`, 
           icon : `success`, 
           showConfirmButton : false, 
           timer : `2000`, 
           toast :  true, 
           position : `bottom-right`,
           showClass: {
               popup: `
                 animate__animated
                 animate__fadeInUp
                 animate__faster
               `
           },
           hideClass: {
               popup: `
               animate__animated
               animate__fadeOutDown
               animate__faster
               `
           }
       })
    
}


// Erorr Callback
const erorrCallback = (err) => {
      Swal.fire({
            title : `Please Allow Location Access To Use App 💖`, 
            icon : `info`, 
            showConfirmButton : false, 
            timer : `2000`, 
            toast :  true, 
            position : `bottom-right`,
            showClass: {
                popup: `
                  animate__animated
                  animate__fadeInUp
                  animate__faster
                `
            },
            hideClass: {
                popup: `
                animate__animated
                animate__fadeOutDown
                animate__faster
                `
            }
        })

        console.log(err)
}

// Create Get Location Function 
const getLocation = () => {
    if(navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(succsesCallback, erorrCallback, {enableHighAccuracy : false, timeout : Infinity , maximumAge : 6000})
    }else {
        Swal.fire({
            icon : `erorr`, 
            title :  `Browser Not Supported`, 
            timer : 1500, 
            toast : true , 
            showConfirmButton : false , 
            position : `bottom-right`,
             showClass: {
                popup: `
                  animate__animated
                  animate__fadeInUp
                  animate__faster
                `
            },
            hideClass: {
                popup: `
                animate__animated
                animate__fadeOutDown
                animate__faster
                `
            }
        })
    }
}


// Create Load Favorite Place & Create Load Location
const loadLastLocation = () => {
  const LastlocationData = localStorage.getItem('lastLocationData'); 
  if(LastlocationData) {
    const lastLocation  = JSON.parse(LastlocationData); 
    generateCard(lastLocation); 
  } 

  // Check Empty Message
  checkLocationEmptyMessage(); 
} 


const loadFavoritePlace = () => {
  const favoritePlaceData = localStorage.getItem('favoritePlace');
  if(favoritePlaceData) {
      const favoritePlace = JSON.parse(favoritePlaceData); 
      favoritePlace.forEach(place => generateFavoriteCard(place)); 
  }
  checkFavoritePlaceEmptyMessage(); 
}

// Event Listener Buttons 
getLocationBtn.addEventListener('click', (e) => {
    e.preventDefault(); 
    getLocation(); 
});

addFavoritePlaceBtn.addEventListener('click', (e) => {
  e.preventDefault(); 
  addFavoritePlace(); 
})
;


// Initiate 
checkLocationEmptyMessage(); 
checkFavoritePlaceEmptyMessage(); 

loadLastLocation(); 
loadFavoritePlace(); 

