// Input Clear
const clearI = () => {
  document.getElementById("input").value = "";
};

// Output Clear
const clearO = () => {
  document.getElementById("out").innerText = "";
};

// Function Tostify
const tostify = (msg) => {
  Toastify({
    text: msg,
    duration: 3000,
    gravity: "bottom",
    position: "left",
    stopOnFocus: true,
    style: {
      background: "linear-gradient(to right, info)",
    },
    onClick: function () {},
  }).showToast();
};

// Simple Alert
const simpleAlert = () => {
  let input = document.getElementById("input").value;
  if (input == "") {
    tostify("Please Type Something");
    return;
  } else if (input.length < 3) {
    tostify("Please Enter You name");
  } else {
    alert(input);
    document.getElementById("out").innerText = input;
  }
};

// Print My Name
const printName = () => {
  let input = document.getElementById("input").value;
  if (input == "") {
    tostify("Please Type Something");
    return;
  } else if (input.length < 3) {
    tostify("Please Enter You name");
  } else {
    document.getElementById("out").innerText = input;
  }
};

// // Print All Cities
let cities = [
  "Faisalabad",
  "Lahore",
  "Karachi",
  "Islamabad",
  "Sahival",
  "Sialkot",
  "Pishawar",
];

//Oriented String
for (let i = 0; i < cities.length; i++) {
  document.getElementById("ostring").innerHTML +=
    i + 1 + ")" + cities[i] + "&nbsp";
}

// Print All cities

function printAll() {
  for (let i = 0; i < cities.length; i++) {
    document.getElementById("out").innerHTML +=
      i + 1 + ")" + cities[i] + "&nbsp" + "<br>";
  }
}

//Add City

function addCity() {
  let cityname = document.getElementById("input").value;
  if (cityname === "" || cityname.length < 3) {
    tostify("Please Your City Name(at least 3 characters)");
    return;
  }
  cities.push(cityname);

  document.getElementById("ostring").innerHTML = "";

  for (let i = 0; i < cities.length; i++) {
    document.getElementById("ostring").innerHTML +=
      i + 1 + ")" + cities[i] + "&nbsp";
  }

  document.getElementById("out").innerHTML =
    '<span style="color:green; display: inline-block;">"Congratulation"</span>' +
    cityname +
    " has Successfuly Added To the Cities";
}

// TAble

function table() {
  let num = +document.getElementById("input").value;
  if (num == "") {
    tostify("Please Enter Your Number");
    return;
  }
  for (let i = 1; i < 11; i++) {
    document.getElementById("out").innerHTML +=
      num + " *" + " " + i + "=" + " " + num * i + "<br>";
  }
}