
// ERP Classroom Courses


const courses = [
  {
    name: "SAP Business One - Functional",
    description: "Learn business operations and ERP processes.",
    modules: ["Introduction to SAP Business One", "Financial Management", "Sales and Purchasing", "Inventory Management"],
    learn: ["Understand business workflows", "Manage financial and sales transactions", "Work with inventory processes"],
    practical: ["Create business transactions", "Manage purchase and sales orders", "Explore inventory activities"]
  },
  {
    name: "SAP Business One - Technical",
    description: "Learn technical concepts and system customization.",
    modules: ["SAP Business One Architecture", "Database Structure", "SQL Queries", "Reports and Customization"],
    learn: ["Understand database structure", "Write basic SQL queries", "Explore reporting and customization"],
    practical: ["Practice SQL queries", "Create reports", "Explore database tables"]
  },
  {
    name: "SAP S/4HANA (SD, MM, FICO)",
    description: "Explore major SAP business modules.",
    modules: ["SAP S/4HANA Introduction", "Sales and Distribution (SD)", "Materials Management (MM)", "Financial Accounting and Controlling (FICO)"],
    learn: ["Understand core SAP modules", "Explore sales and purchasing processes", "Understand financial processes"],
    practical: ["Explore module workflows", "Practice sample business scenarios", "Understand integrated processes"]
  },
  {
    name: "SAP ABAP",
    description: "Learn programming concepts for SAP applications.",
    modules: ["Introduction to ABAP", "ABAP Data Types", "Internal Tables", "Reports and Forms"],
    learn: ["Understand ABAP programming", "Work with internal tables", "Develop basic reports"],
    practical: ["Write basic ABAP programs", "Create simple reports", "Practice debugging concepts"]
  },
  {
    name: "ERPNext - Functional",
    description: "Understand ERPNext business workflows.",
    modules: ["ERPNext Introduction", "Accounting", "Stock Management", "Sales and Purchasing", "Human Resources"],
    learn: ["Understand ERPNext modules", "Manage business workflows", "Explore accounting and stock processes"],
    practical: ["Create sample transactions", "Explore stock entries", "Practice sales and purchase workflows"]
  },
  {
    name: "ERPNext - Technical",
    description: "Explore ERPNext development and customization.",
    modules: ["ERPNext Architecture", "Python Basics", "JavaScript", "Custom Applications", "API Integration"],
    learn: ["Understand ERPNext technical structure", "Explore customization", "Understand basic API concepts"],
    practical: ["Explore custom fields", "Practice basic scripting", "Understand application customization"]
  }
];

const courseList = document.getElementById("course-list");

courses.forEach(function(course) {
  const card = document.createElement("div");
  card.className = "course-card";

  card.innerHTML = `
    <h3>${course.name}</h3>
    <p>${course.description}</p>

    <details>
      <summary>View Course Details</summary>

      <h4>Course Modules</h4>
      <ul>${course.modules.map(item => `<li>${item}</li>`).join("")}</ul>

      <h4>What You Will Learn</h4>
      <ul>${course.learn.map(item => `<li>${item}</li>`).join("")}</ul>

      <h4>Hands-on Practice</h4>
      <ul>${course.practical.map(item => `<li>${item}</li>`).join("")}</ul>
    </details>

    <a href="#contact" class="course-btn">Enquire Now</a>
  `;

  courseList.appendChild(card);
});
// Enquiry form: dono emails par mail kholta hai
const enquiryForm = document.getElementById("enquiry-form");

enquiryForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("student-name").value.trim();
  const email = document.getElementById("student-email").value.trim();
  const phone = document.getElementById("student-phone").value.trim();
  const course = document.getElementById("student-course").value;
  const message = document.getElementById("student-message").value.trim();

  const to = "sales@erpclassroom.com,dhairya@erpclassroom.com";
  const subject = "New Enquiry: " + course;
  const body =
    "Name: " + name + "\n" +
    "Email: " + email + "\n" +
    "Phone: " + phone + "\n" +
    "Course: " + course + "\n" +
    "Message: " + message;

  const isMobile = /Android|iPhone|iPad/i.test(navigator.userAgent);

  if (isMobile) {
    window.location.href =
      "mailto:" + to +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);
  } else {
    window.open(
      "https://mail.google.com/mail/?view=cm&to=" + encodeURIComponent(to) +
      "&su=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body),
      "_blank"
    );
  }
});