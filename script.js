let movies = [
    {
      name: "Leo Dhass",
      des: "Leo was theatrically released on 19 october 2023 in standard and IMAX formats,apart from its original tamil language,it was also released on disney+.",
       image:  "img.html/vijay.png.jpg",
    },
    {
      name: "Money Heist",
      des: "Money Heist is generally considered a good series, particularly praised for its thrilling plot, strong characters, and engaging storytelling, especially in the first two seasons. platform Disney+.",
      image: "img.html/money heists.jpg",
    },
    {
      name: "Avengers End Game",
      des: "Avengers End Game produced by marvel studios and distributed by walt disney studios motion pictures.",
      image: "img.html/marvels.png.jpg",
    },
  
    {
      name: "Big George Foreman",
      des: " The Miraculous Story of the Once and Future Heavyweight Champion of the World",
      image: "img.html/big man.jpg",
    },
  
    {
      name: "Luca",
      des: "Luca is a Disney-Pixar animated film released in 2021.",
      image: "img.html/luca.png.jpg",
    },
  ];
  
  const carousel = document.querySelector(".carousel");
  let sliders = [];
  
  let slideIndex = 0; // track the current slide
  
  const createSlide = () => {
    if (slideIndex >= movies.length) {
      slideIndex = 0;
    }
  
    // create DOM Elements
    let slide = document.createElement("div");
    let imgElement = document.createElement("img");
    let content = document.createElement("div");
    let h1 = document.createElement("h1");
    let p = document.createElement("p");
  
    // attaching all element
    imgElement.appendChild(document.createTextNode(""));
    h1.appendChild(document.createTextNode(movies[slideIndex].name));
    p.appendChild(document.createTextNode(movies[slideIndex].des));
    content.appendChild(h1);
    content.appendChild(p);
    slide.appendChild(content);
    slide.appendChild(imgElement);
    carousel.appendChild(slide);
  
    // setting up images
    imgElement.src = movies[slideIndex].image;
    slideIndex++;
  
    // setting elements classnames
    slide.className = "slider";
    content.className = "slide-content";
    h1.className = "movie-title";
    p.className = "movie-des";
  
    sliders.push(slide);
  
    if (sliders.length) {
      sliders[0].style.marginLeft = `calc(-${100 * (sliders.length - 2)}% - ${
        30 * (sliders.length - 2)
      }px)`;
    }
  };
  
  for (let i = 0; i < 3; i++) {
    createSlide();
  }
  
  setInterval(() => {
    createSlide();
  }, 3000);
  
  // video cards
  
  const videoCards = document.querySelectorAll(".video-card");
  
  videoCards.forEach((item) => {
    item.addEventListener("mouseover", () => {
      let video = item.children[1];
      video.play();
    });
    item.addEventListener("mouseleave", () => {
      let video = item.children[1];
      video.pause();
    });
  });
  
  // cards sliders
  
  let cardContainers = document.querySelectorAll(".card-container");
  let preBtns = document.querySelectorAll(".pre-btn");
  let nxtBtns = document.querySelectorAll(".nxt-btn");
  
  // Function to scroll the card container to the left
  function scrollLeft(container) {
    container.scrollLeft -= container.clientWidth;
  }
  
  // Function to scroll the card container to the right
  function scrollRight(container) {
    container.scrollLeft += container.clientWidth;
  }
  
  // Attach click event listeners to previous and next buttons
  preBtns.forEach((preBtn, index) => {
    preBtn.addEventListener("click", () => {
      scrollLeft(cardContainers[index]);
    });
  });
  
  nxtBtns.forEach((nxtBtn, index) => {
    nxtBtn.addEventListener("click", () => {
      scrollRight(cardContainers[index]);
    });
  });