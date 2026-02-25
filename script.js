"use strict";

const navBtns = document.querySelectorAll(".nav-btn");
const btnHome = document.querySelector(".btn-home");
const btnSkills = document.querySelector(".btn-skills");
const btnProjects = document.querySelector(".btn-projects");
const seeMoreProjeects = document.querySelector(".btn-see-more");
const skillsLogo = document.querySelectorAll(".skill-links");
const body = document.querySelector("body");
const bodyText = document.querySelectorAll(".body-text");
const bodyLogo = document.querySelectorAll(".sociol-logo");
const sectionLogo = document.querySelectorAll(".section-logo");
const bodyLinks = document.querySelectorAll(".links");
const bodyGreenLinks = document.querySelectorAll(".green-links");
const logo = document.querySelectorAll(".logo");
const bodyContent = document.querySelectorAll(".body-content");

const homePicture = document.querySelector(".home-picture");
const homeTextContainer = document.querySelector(".home-text-container");
const projectTabs = document.querySelector(".project-tabs");
const projectContaints = document.querySelectorAll(".project-content");
const header = document.querySelector("header");
const navBar = document.querySelector(".navbar");
const skillsContainer = document.querySelector(".skills-container");
const allSections = document.querySelectorAll(".section");
const section1 = document.querySelector("#section-1");
const section2 = document.querySelector("#section-2");
const myPicture = document.querySelector(".my-picture");
const homeText = document.querySelector(".home-text-container");
const theme = document.querySelector(".theme");
const menuBar = document.querySelector(".menu-logo");
const learnMore = document.querySelectorAll("learn-more");
const getLocation = document.querySelector(".user-location");

let darkTheme = false;
theme.addEventListener("click", function () {
  const footerTag = document.querySelector(".footer-tag");
  body.classList.toggle("dark-body");
  bodyText.forEach((text) => text.classList.toggle("dark-text"));
  bodyGreenLinks.forEach((greenLinks) =>
    greenLinks.classList.toggle("dark-green")
  );
  logo.forEach((logo) => logo.classList.toggle("dark-logo"));
  sectionLogo.forEach((logo) => logo.classList.toggle("dark-logo"));
  bodyLinks.forEach((link) => link.classList.toggle("dark-text"));
  footerTag.classList.toggle("dark-text");
  if (darkTheme) {
    myPicture.style.boxShadow = "0 0 20em black";
    theme.src = "logo/dark-mode.png";
  } else {
    myPicture.style.boxShadow = "0 0 2em white";
    theme.src = "logo/summer.png";
  }
  darkTheme = !darkTheme;
});

let isVisibleNav = false;
menuBar.addEventListener("click", function () {
  if (isVisibleNav) {
    navBar.style.display = "none";
    menuBar.src = "logo/menu.png";
  } else {
    navBar.style.display = "grid";
    menuBar.src = "logo/close.png";
  }
  isVisibleNav = !isVisibleNav;
});

const handelHoverNav = function (e, opacityValue) {
  if (e.target.classList.contains("nav-btn")) {
    const btn = e.target;
    const siblings = btn.closest(".navbar").querySelectorAll(".nav-btn");
    const navLogo = document.querySelector(".heading_logo-container");
    siblings.forEach((btns) => {
      if (btns !== e.target) btns.style.opacity = opacityValue;
    });
    navLogo.style.opacity = opacityValue;
  }
};

navBar.addEventListener("click", function (e) {
  e.preventDefault();
  if (e.target.classList.contains("nav-btn")) {
    document
      .querySelector(e.target.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  }
});
navBar.addEventListener("mouseover", (e) => handelHoverNav(e, 0.5));
navBar.addEventListener("mouseout", (e) => handelHoverNav(e, 1));

const handleNavbar = function (entries, Obeserver) {
  entries.forEach((entry) => {
    entry.isIntersecting
      ? header.classList.remove("sticky-nav")
      : header.classList.add("sticky-nav");
  });
};
const navbarObserver = new IntersectionObserver(handleNavbar, {
  root: null,
  trasHold: 0,
  rootMargin: "-90px",
});
navbarObserver.observe(document.querySelector("#section-1"));
const handelHoverSkills = function (e, opacityValue) {
  if (
    e.target.classList.contains("skill-links") ||
    e.target.classList.contains("skills-logo")
  ) {
    let siblings, link, perent;
    if (e.target.classList.contains("links")) {
      link = e.target;
      siblings = link.closest(".skills-container").querySelectorAll(".links");
      siblings.forEach((links) => {
        if (links !== e.target) links.style.opacity = opacityValue;
      });
    }
    if (e.target.classList.contains("skills-logo")) {
      link = e.target;
      perent = link.parentElement;
      siblings = perent.closest(".skills-container").querySelectorAll(".links");
      siblings.forEach((links) => {
        if (perent.children !== links.children) {
          links.style.opacity = opacityValue;
        }
      });
    }
  }
};

skillsContainer.addEventListener("mouseover", (e) => handelHoverSkills(e, 0.5));
skillsContainer.addEventListener("mouseout", (e) => handelHoverSkills(e, 1));

const sectionObsCallback = function (entries, Obeserver) {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) {
      entry.target.classList.add("section-hidden");
    } else {
      if (entry.target === section1) {
        homePicture.classList.add("home-picture-animation");
        homeTextContainer.classList.add("hometext-animation");
      }
      if (entry.target == section2) {
        document.querySelector(".about").classList.add("about-animation");
        // aboutText.classList.add("home-text-animation");
      }
      entry.target.classList.remove("section-hidden");
    }
  });
};

const sectionOveserver = new IntersectionObserver(sectionObsCallback, {
  roo: null,
  trasHold: 0.15,
});
allSections.forEach((section) => {
  sectionOveserver.observe(section);
});

// projectTabs.addEventListener("click", function (e) {
//   if (e.target.classList.contains("tab")) {
//     const clicked = e.target;
//     const allTabs = clicked.closest(".project-tabs").querySelectorAll(".tab");
//     const dataTab = e.target.dataset.tab;
//     e.target.classList.add("tab-active");
//     allTabs.forEach((t) => {
//       if (clicked !== t) t.classList.remove("tab-active");
//       document
//         .querySelector(`.project-${t.dataset.tab}`)
//         .classList.add("project-content-hidden");
//     });
//     document
//       .querySelector(`.project-${dataTab}`)
//       .classList.remove("project-content-hidden");
//   }
// });
let isIncreasHeight = true;
seeMoreProjeects.addEventListener("click", function () {
  if (isIncreasHeight) {
    document.querySelector("#section-3").classList.add("increas-height");
    seeMoreProjeects.textContent = "See Less ↑";
    seeMoreProjeects.classList.add("see-less");
    document.querySelector(".project-2").style.opacity = "100";
  } else {
    document.querySelector("#section-3").classList.remove("increas-height");
    seeMoreProjeects.textContent = "See More ↓";
    seeMoreProjeects.classList.remove("see-less");
    document.querySelector(".project-2").style.opacity = "0";
  }
  isIncreasHeight = !isIncreasHeight;
});

const projectContents = document.querySelectorAll(".project-content");

const contentCallback = function (entries, Obeserver) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.children[0].classList.add("visible-img");
      entry.target.children[1].classList.add("visible-img");
    }
  });
};

const projectContentObserver = new IntersectionObserver(contentCallback, {
  root: null,
  trasHold: 0,
  rootMargin: "-200px",
});
projectContents.forEach((content) => {
  projectContentObserver.observe(content);
});

const bodyContentCallback = function (entries, Obeserver) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      // return;
      console.log("yes");
      entry.target.style.opacity = 100;
    }
    // bodyContentsObserver.unobserve();
  });
};

const bodyContentObserver = new IntersectionObserver(bodyContentCallback, {
  root: null,
  trasHold: 0,
  rootMargin: "-200px",
});
bodyContent.forEach((content) => {
  bodyContentObserver.observe(content);
});

section1.addEventListener("click", function (e) {
  if (e.target.classList.contains("learn-more")) {
    section2.scrollIntoView({ behavior: "smooth" });
    console.log("scrolled");
  } else {
    return;
  }
});

const userName = document.querySelector(".user-name");
const userEmail = document.querySelector(".user-email");
const userMsg = document.querySelector(".user-msg");
const sendBtn = document.querySelector(".send-btn");
const confirmName = document.querySelector(".confirm-name");
const confirmEmail = document.querySelector(".confirm-email");
const confirmMsg = document.querySelector(".confirm-msg");
const userId = document.querySelector(".user-id");
const overlay = document.querySelector(".overlay");
const yesBtn = document.querySelector(".yes-btn");
const userLocationPermition = document.querySelector(
  ".user-location-permition"
);
// const userLocationPermitionBtnsContainer = document.querySelector(
//   ".user-location-permition-btns-container"
// );
// const locationCheckbox = document.querySelector(".location-checkbox");

//Get User Location
let count = 0;
getLocation.addEventListener("click", function () {
  if (count === 0) {
    userLocationPermition.classList.remove("hidden");
    // overlay.classList.remove("hidden");
    document.querySelector(".user-info-form").style.filter = "blur(10px)";
    document.querySelector(".contact-picture").style.filter = "blur(10px)";
  }
  count++;
});

let checked = false;
userLocationPermition.addEventListener("click", function (e) {
  let checkboxValue;
  if (e.target.classList.contains("location-checkbox") && !checked) {
    this.checkboxValue = 1;
    yesBtn.classList.add("green-btn");
    checked = !checked;
    return 1;
  }

  if (e.target.classList.contains("location-checkbox") && checked) {
    this.checkboxValue = undefined;
    yesBtn.classList.remove("green-btn");
    checked = !checked;
    return 1;
  }

  if (e.target.classList.contains("yes-btn") && this.checkboxValue === 1) {
    userLocationPermition.classList.add("hidden");
    document.querySelector(".user-info-form").style.filter = "blur(0px)";
    document.querySelector(".contact-picture").style.filter = "blur(0px)";
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        function (position) {
          console.log(position);
          const { latitude, longitude } = position.coords;
          console.log(latitude, longitude);
          getLocationData(latitude, longitude);
        },
        function () {
          alert("Can't get your location");
        }
      );
    }
  }

  if (e.target.classList.contains("no-btn")) {
    getLocation.focus();
    userLocationPermition.classList.add("hidden");
    document.querySelector(".user-info-form").style.filter = "blur(0px)";
    document.querySelector(".contact-picture").style.filter = "blur(0px)";
  }
});

const getLocationData = function (lat, lng) {
  fetch(
    `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}`
  )
    .then((response) => {
      if (!response.ok) throw new Error("Something went wrong!");
      return response.json();
    })
    .then((data) => {
      getLocation.value = `${data.city}, ${data.localityInfo.administrative[2].name},${data.principalSubdivision},${data.countryName}`;
    });
};

const userLocation = document.querySelector(".user-location");

sendBtn.addEventListener("click", function () {
  const email = "dipanshuk035@gmail.com";
  const subject = encodeURIComponent("Subject");
  const name = "Dipanshu";
  const body = encodeURIComponent(
    `Hi ${name}, I'm ${userName.value} from ${userLocation.value} and I wanted to reach out to you. `
  );
  window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
});

// class User {
//   constructor(name, email, location, msg) {
//     this.name = name;
//     this.email = email;
//     this.location = location;
//     this.msg = msg;
//   }

//   getUserDetails() {}

//   rendorDetails() {}
// }
