document.addEventListener("DOMContentLoaded", function() {
    const profileInfo = {
        name: "Jeevan N Kanchan",
        course: "B.Tech in Computer Science",
        semester: "3rd Semester",
        hobbies: ["Coding", "Reading", "Gaming"],
        email: "jeevan@example.com"
    };

    const nameElement = document.getElementById("name");
    const courseElement = document.getElementById("course");
    const semesterElement = document.getElementById("semester");
    const hobbiesElement = document.getElementById("hobbies");
    const emailElement = document.getElementById("email");

    nameElement.textContent = profileInfo.name;
    courseElement.textContent = profileInfo.course;
    semesterElement.textContent = profileInfo.semester;
    emailElement.textContent = profileInfo.email;

    profileInfo.hobbies.forEach(hobby => {
        const li = document.createElement("li");
        li.textContent = hobby;
        hobbiesElement.appendChild(li);
    });

    const sections = document.querySelectorAll("section");
    
    // Function to check if element is in viewport
    const isInViewport = (element) => {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    };

    // Function to handle scroll and reveal sections
    const revealSections = () => {
        sections.forEach(section => {
            if (isInViewport(section)) {
                section.classList.add("visible");
            }
        });
    };

    // Add visible class immediately for sections in viewport
    revealSections();

    // Listen for scroll events
    window.addEventListener("scroll", revealSections);
});