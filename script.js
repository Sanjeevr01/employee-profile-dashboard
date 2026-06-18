// Employee Data

const employees = [
  {
    id: 101,
    name: "Saravana Kumar",
    designation: "Java Full Stack Developer",
    department: "IT",
    email: "kumar@example.com",
    phone: "+919876543210",
  },
  {
    id: 102,
    name: "Rahul Sharma",
    designation: "Angular Developer",
    department: "IT",
    email: "rahul@example.com",
    phone: "+919876543211",
  },
  {
    id: 103,
    name: "Priya Singh",
    designation: "QA Engineer",
    department: "Testing",
    email: "priya@example.com",
    phone: "+919876543212",
  },
  {
    id: 104,
    name: "Amit Patel",
    designation: "DevOps Engineer",
    department: "Cloud",
    email: "amit@example.com",
    phone: "+919876543213",
  },
  {
    id: 105,
    name: "Neha Gupta",
    designation: "Business Analyst",
    department: "Operations",
    email: "neha@example.com",
    phone: "+919876543214",
  },
  {
    id: 106,
    name: "Vikram Reddy",
    designation: "UI/UX Designer",
    department: "Design",
    email: "vikram@example.com",
    phone: "+919876543215",
  },
  {
    id: 107,
    name: "Anjali Mehta",
    designation: "Marketing Specialist",
    department: "Marketing",
    email: "anjali@example.com",
    phone: "+919876543216",
  },
  {
    id: 108,
    name: "Suresh Kumar",
    designation: "HR Manager",
    department: "Human Resources",
    email: "suresh@example.com",
    phone: "+919876543217",
  }
];

// save employee data to local storage
localStorage.setItem("employees", JSON.stringify(employees));

// Read employee data from local storage
const storedEmployees = JSON.parse(localStorage.getItem("employees"));

// Employee container
const employeeContainer = document.getElementById("employeeContainer");

// Display employee data
function displayEmployees(employeeList) {
  employeeContainer.innerHTML = "";

  employeeList.forEach((employee) => {
    /* Start -  Adding Employee Card */
    const card = document.createElement("div");
    card.classList.add("employee-card");
    card.innerHTML = `

            <canvas
                id="avatar-${employee.id}"
                width="80"
                height="80">
            </canvas>

            <h3>${employee.name}</h3>

            <p><strong>ID:</strong> ${employee.id}</p>

            <p><strong>Designation:</strong>
            ${employee.designation}</p>

            <p><strong>Department:</strong>
            ${employee.department}</p>

            <p>
                <a href="mailto:${employee.email}">
                    Email
                </a>
            </p>

            <p>
                <a href="sms:${employee.phone}">
                    SMS
                </a>
            </p>
        `;

    employeeContainer.appendChild(card);

    /* End -  Adding Employee Card */

    /* Start -  Adding Canvas Avatar */

    const canvas = document.getElementById(`avatar-${employee.id}`);
    const ctx = canvas.getContext("2d");

    // Circle
    ctx.beginPath();
    ctx.arc(40, 40, 35, 0, Math.PI * 2);
    ctx.fillStyle = "#3498db";
    ctx.fill();

    // Initials
    const initials = employee.name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase();

    ctx.fillStyle = "white";
    ctx.font = "20px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.fillText(initials, 40, 40);

    /* End -  Adding Canvas Avatar */
  });
}

/* Start - Search Employee */
const searchBox = document.getElementById("searchBox");
searchBox.addEventListener("keyup", (event) => {
  const searchText = event.target.value.toLowerCase();
  const filteredEmployees = storedEmployees.filter((employee) =>
    employee.name.toLowerCase().includes(searchText),
  );
  displayEmployees(filteredEmployees);
});

/* End - Search Employee */

/* Start - Feature Detection using Modernizr */
const featureList = document.getElementById("featureList");

const features = [
  {
    name: "Canvas",
    supported: Modernizr.canvas,
  },
  {
    name: "LocalStorage",
    supported: Modernizr.localstorage,
  },
  {
    name: "CSS Transitions",
    supported: Modernizr.csstransitions,
  },
];

featureList.innerHTML = "";
features.forEach((feature) => {
  const li = document.createElement("li");

  li.textContent = feature.supported
    ? `✅ ${feature.name} Supported`
    : `❌ ${feature.name} Not Supported`;

  featureList.appendChild(li);
});

/* End - Feature Detection using Modernizr */

/* Start - Geolocation API */

const locationInfo = document.getElementById("locationInfo");

if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;

      locationInfo.innerHTML = `
        Latitude: ${latitude.toFixed(4)} <br>
        Longitude: ${longitude.toFixed(4)}
      `;

      localStorage.setItem(
        "userLocation",
        JSON.stringify({
          latitude,
          longitude,
        }),
      );
    },
    () => {
      locationInfo.textContent = "Unable to retrieve location.";
    },
  );
} else {
  locationInfo.textContent = "Geolocation is not supported.";
}

/* End - Geolocation API */

/* Start - Real Time Updates */

const notification = document.getElementById("notification");
const messages = [
  "🔔 New Employee Added",
  "🔔 Employee Profile Updated",
  "🔔 Department Information Updated",
  "🔔 New Project Assigned",
  "🔔 Team Meeting Scheduled",
];
let index = 0;
setInterval(() => {
  notification.textContent = `${messages[index]} - ${new Date().toLocaleTimeString()}`;
  index = (index + 1) % messages.length;
}, 5000);

/* End - Real Time Updates */

// Initial Load
displayEmployees(storedEmployees);
