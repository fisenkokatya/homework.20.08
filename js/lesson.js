// слайдер

let slide = document.querySelectorAll(".slide");
let currentSlide = 0;

function showSlide(n) {
  slide.forEach(function (element) {
    element.classList.remove("active_slide");
  });
  slide[n].classList.add("active_slide");
}

function nextSlide() {
  currentSlide = currentSlide + 1;
  if (currentSlide >= slide.length) {
    currentSlide = 0;
  }
  showSlide(currentSlide);
}

setInterval(function () {
  nextSlide();
}, 3000);

const prev = document.querySelector("#prev");
const next = document.querySelector("#next");

function prevSlide() {
  currentSlide = currentSlide - 1;
  if (currentSlide < 0) {
    currentSlide = slide.length - 1;
  }
  showSlide(currentSlide);
}

next.addEventListener("click", function () {
  nextSlide();
});

prev.addEventListener("click", function () {
  prevSlide();
});

// CONVERTOR

const usdInput = document.querySelector("#usd");
const somInput = document.querySelector("#som");
const eurInput = document.querySelector("#eur");

const converter = (data, input, targetInputs) => {
  input.oninput = () => {
    if (input.value === "") {
      targetInputs.forEach((target) => (target.value = ""));
      return;
    }

    if (input.id === "som") {
      targetInputs[0].value = (input.value / data.usd).toFixed(2);
      targetInputs[1].value = (input.value / data.eur).toFixed(2);
    }
    if (input.id === "usd") {
      targetInputs[0].value = (input.value * data.usd).toFixed(2);
      targetInputs[1].value = (input.value * data.eur).toFixed(2);
    }
    if (input.id === "eur") {
      targetInputs[0].value = (input.value / data.eur).toFixed(2);
      targetInputs[1].value = ((input.value * data.usd) / data.eur).toFixed(2);
    }
  };
};

const getCurrency = () => {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", "../data/converter.json");
    xhr.setRequestHeader("Content-type", "application/json");

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        const data = JSON.parse(xhr.response);
        resolve(data);
      } else {
        reject(new Error("Failed to get converter data."));
      }
    };

    xhr.onerror = () => {
      throw new Error("Network error");
    };

    xhr.send();
  });
};

getCurrency()
  .then((data) => {
    converter(data, somInput, [usdInput, eurInput]);
    converter(data, usdInput, [somInput, eurInput]);
    converter(data, eurInput, [somInput, usdInput]);
  })
  .catch((error) => {
    console.log(error.message);
  });
