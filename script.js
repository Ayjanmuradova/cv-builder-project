// Function to create and append new HTML elements
function createAndAppend(parent, tag, className, textContent = '', href = '') {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (textContent) element.textContent = textContent;
    if (href) element.href = href;
    parent.appendChild(element);
    return element;
}

// Function to render the CV using the provided JSON data
function renderCV(data) {
    // Render Header
    const header = document.getElementById('cv-header');
    createAndAppend(header, 'h1', 'text-4xl font-bold mb-1', data.personalInfo.name);
    createAndAppend(header, 'p', 'text-lg text-gray-300', data.personalInfo.title);
    createAndAppend(header, 'p', 'mt-4 max-w-2xl mx-auto text-gray-200', data.personalInfo.summary);

    // Render Contact Info
    const contactSection = document.getElementById('personal-info');
    const contactCard = createAndAppend(contactSection, 'div', 'card');
    for (const key in data.personalInfo.contact) {
        const link = data.personalInfo.contact[key];
        const item = createAndAppend(contactCard, 'p', 'mb-2 flex items-center');
        const icon = createAndAppend(item, 'span', 'inline-block w-6 h-6 mr-2');
        const text = createAndAppend(item, 'a', 'text-blue-600 hover:underline', link);
        
        // Set SVG icons based on the key
        switch (key) {
            case 'email':
                icon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" class="h-full w-full" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-2 2a4 4 0 00-4 4h-4a4 4 0 00-4-4"/></svg>`;
                text.href = `mailto:${link}`;
                break;
            case 'phone':
                icon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" class="h-full w-full" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.26.96a11 11 0 005.828 5.828l.96-2.26a1 1 0 011.21-.502l4.493 1.498A1 1 0 0121 16.72V19a2 2 0 01-2 2h-1c-1.332 0-2.617-.45-3.617-1.258l-1.026-1.026c-.36-.36-.838-.562-1.342-.562-1.002 0-1.92.518-2.428 1.344l-2.484 4.12A12.016 12.016 0 013.72 13.91l4.12-2.484c.826-.508 1.344-1.426 1.344-2.428 0-.504-.202-.982-.562-1.342l-1.026-1.026C6.722 5.568 5.437 5 4.105 5H3z"/></svg>`;
                text.href = `tel:${link}`;
                break;
            case 'linkedin':
                icon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" class="h-full w-full" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.765s.784-1.765 1.75-1.765 1.75.79 1.75 1.765-.783 1.765-1.75 1.765zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>`;
                text.href = `https://${link}`;
                break;
            case 'github':
                icon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" class="h-full w-full" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.304.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.046.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>`;
                text.href = `https://${link}`;
                break;
        }
    }

    // Render Skills
    const skillsSection = document.getElementById('skills');
    const skillsCard = createAndAppend(skillsSection, 'div', 'card');
    const skillList = createAndAppend(skillsCard, 'div', 'skill-list');
    data.skills.forEach(skill => {
        createAndAppend(skillList, 'span', 'skill-item', skill);
    });

    // Render Experience
    const experienceSection = document.getElementById('experience');
    data.experience.forEach(job => {
        const jobCard = createAndAppend(experienceSection, 'div', 'card mb-4');
        createAndAppend(jobCard, 'h3', 'job-title', job.jobTitle);
        createAndAppend(jobCard, 'p', 'company', `${job.company} | ${job.location}`);
        createAndAppend(jobCard, 'p', 'duration', job.duration);
        const responsibilitiesList = createAndAppend(jobCard, 'ul', 'list-disc list-inside mt-2 text-gray-700');
        job.responsibilities.forEach(resp => {
            createAndAppend(responsibilitiesList, 'li', '', resp);
        });
    });

    // Render Education
    const educationSection = document.getElementById('education');
    data.education.forEach(edu => {
        const eduCard = createAndAppend(educationSection, 'div', 'card mb-4');
        createAndAppend(eduCard, 'h3', 'degree', edu.degree);
        createAndAppend(eduCard, 'p', 'university', `${edu.university} | ${edu.location}`);
        createAndAppend(eduCard, 'p', 'duration', edu.duration);
    });
    
    // Render Projects
    const projectsSection = document.getElementById('projects');
    data.projects.forEach(project => {
        const projectItem = createAndAppend(projectsSection, 'div', 'project-item card mb-4');
        createAndAppend(projectItem, 'h3', 'job-title', project.name);
        createAndAppend(projectItem, 'p', 'text-gray-700 mt-1', project.description);
        if (project.link) {
            const linkP = createAndAppend(projectItem, 'p', 'mt-2 text-sm');
            createAndAppend(linkP, 'a', 'text-blue-600 hover:underline', 'View Project', project.link);
        }
    });
}

// Function to run when the window loads
window.onload = function() {
    fetch('data.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Could not find or load data.json file.');
            }
            return response.json();
        })
        .then(data => {
            // When data is successfully loaded, run the render function
            renderCV(data);
        })
        .catch(error => {
            console.error('Error loading data:', error);
            // Show an error message to the user
            document.querySelector('.cv-container').innerHTML = `
                <div class="p-8 text-center text-red-500 font-bold">
                    An error occurred while loading CV data. Please ensure the data.json file is in the correct location.
                </div>
            `;
        });
};
