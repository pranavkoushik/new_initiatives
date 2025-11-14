// Dynamic content loader for New Initiatives Team Website

document.addEventListener('DOMContentLoaded', function() {
    // Load projects dynamically
    loadProjects();
    // Load team members dynamically
    loadTeam();
});

function loadProjects() {
    const projectsContainer = document.getElementById('projects-container');
    if (!projectsContainer || typeof projectsData === 'undefined') return;

    projectsContainer.innerHTML = projectsData.map(project => `
        <div class="col-lg-12 col-12 mb-5">
            <div class="projects-thumb projects-linear">
                <div class="row align-items-center">
                    <div class="col-lg-4 col-md-5 col-12">
                        <img src="${project.image}" class="projects-image img-fluid" alt="${project.title}">
                    </div>
                    <div class="col-lg-8 col-md-7 col-12">
                        <div class="projects-info p-4">
                            <div class="d-flex justify-content-between align-items-start mb-3">
                                <div>
                                    <h3 class="projects-title mb-2">${project.title}</h3>
                                    <small class="text-muted">Last updated: ${formatDate(project.lastUpdated)}</small>
                                </div>
                            </div>
                            
                            <p class="mb-3">${project.description}</p>
                            
                            <div class="mb-3">
                                <strong class="d-block mb-2">Team Members:</strong>
                                <div class="d-flex flex-wrap gap-2">
                                    ${project.teamMembers.map(member => `
                                        <span class="badge bg-secondary">${member}</span>
                                    `).join('')}
                                </div>
                            </div>
                            
                            <div class="mb-3">
                                <strong class="d-block mb-2">Tags:</strong>
                                <div class="d-flex flex-wrap gap-2">
                                    ${project.tags.map(tag => `
                                        <span class="badge bg-primary">${tag}</span>
                                    `).join('')}
                                </div>
                            </div>
                            
                            <div class="project-links">
                                <strong class="d-block mb-2">Documentation:</strong>
                                <div class="d-flex flex-wrap gap-2">
                                    ${project.links.map(link => `
                                        <a href="${link.url}" target="_blank" class="btn btn-sm custom-btn custom-border-btn">
                                            <i class="bi-link-45deg me-1"></i>${link.type}
                                        </a>
                                    `).join('')}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function loadTeam() {
    const teamContainer = document.getElementById('team-container');
    if (!teamContainer || typeof teamData === 'undefined') return;

    teamContainer.innerHTML = teamData.map(member => `
        <div class="col-lg-4 col-md-6 col-12 mb-4">
            <div class="team-thumb">
                <div class="team-image-wrap">
                    <img src="${member.image}" class="team-image img-fluid" alt="${member.name}">
                </div>
                <div class="team-info">
                    <h4 class="mb-1">${member.name}</h4>
                    <p class="team-role mb-2">${member.role}</p>
                    <p class="team-description">${member.description}</p>
                </div>
            </div>
        </div>
    `).join('');
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}
