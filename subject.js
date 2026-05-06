function renderSubject(list) {
    const container = document.getElementById("subject-container");

    if (list.length === 0) {
        container.innerHTML = `<p class="empty-msg">No subject found.</p>`;
        return;
    }

    list.forEach(function (subject) {
        const getGradeInfo = getGradeLetter(subject.grade);

        const cards = document.createElement("article");
        cards.className = "subject-card";
        cards.dataset.id = subject.id;

        cards.innerHTML = `
        <div class="card-header">
        <h3>${subject.name}</h3>
        <span class="badge">${subject.code}</span>
        </div>

        <div class="card-body">
        <div class="grade-badge ${getGradeInfo.css}
        ${subject.grade}% - ${getGradeInfo.letter}
        </div>
<p class="credits>Credits: ${subject.credits}</p>
<p class="description">${subject.description}</p>
   `
   container.appendChild(card);
    })

}
document.addEventListener("DOMContentLoaded", function () {
    renderSubject(subject);
});