// Real-time preview
const nameInput = document.getElementById('name-input');
const emailInput = document.getElementById('email-input');
const phoneInput = document.getElementById('phone-input');
const educationInput = document.getElementById('education-input');
const skillsInput = document.getElementById('skills-input');
const experienceInput = document.getElementById('experience-input');

function updatePreview() {
    // Template 1
    document.getElementById('name-preview').textContent = nameInput.value || "Your Name";
    document.getElementById('email-preview').textContent = emailInput.value || "Email";
    document.getElementById('phone-preview').textContent = phoneInput.value || "Phone";
    document.getElementById('education-preview').textContent = educationInput.value || "Your education details";
    document.getElementById('skills-preview').textContent = skillsInput.value || "Your skills";
    document.getElementById('experience-preview').textContent = experienceInput.value || "Your experience";

    // Template 2
    document.getElementById('name-preview2').textContent = nameInput.value || "Your Name";
    document.getElementById('email-preview2').textContent = `${emailInput.value || "Email"} | ${phoneInput.value || "Phone"}`;
    document.getElementById('education-preview2').textContent = educationInput.value || "";
    document.getElementById('skills-preview2').textContent = skillsInput.value || "";
    document.getElementById('experience-preview2').textContent = experienceInput.value || "";
}

// Event listeners
[nameInput, emailInput, phoneInput, educationInput, skillsInput, experienceInput].forEach(input => {
    input.addEventListener('input', updatePreview);
});

// Template switch
const templateSelect = document.getElementById('template-select');
templateSelect.addEventListener('change', () => {
    document.getElementById('template1').style.display = 'none';
    document.getElementById('template2').style.display = 'none';
    document.getElementById(templateSelect.value).style.display = 'block';
});

// PDF Download
document.getElementById('download-btn').addEventListener('click', () => {
    const selectedTemplate = templateSelect.value;
    const element = document.getElementById(selectedTemplate);
    html2pdf().from(element).save('Resume.pdf');
});