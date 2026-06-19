// XP SYSTEM

let xp = 0;
let level = 1;

const xpText =
document.getElementById("xp");

const levelText =
document.getElementById("level");

const gainBtn =
document.getElementById("gainXpBtn");

const progressFill =
document.querySelector(".progress-fill");

function updateUI(){

    xpText.textContent = xp;

    levelText.textContent = level;

    progressFill.style.width =
    xp + "%";

}

gainBtn.addEventListener("click", () => {

    xp += 20;

    if(xp >= 100){

        xp = 0;

        level++;

        alert(
        "🎉 Level Up! Now Level " +
        level
        );

    }

    updateUI();

});

updateUI();
/* =========================
   SAVE DATA
========================= */

const savedXP = localStorage.getItem("xp");
const savedLevel = localStorage.getItem("level");

if(savedXP){
    xp = Number(savedXP);
}

if(savedLevel){
    level = Number(savedLevel);
}

updateUI();

gainBtn.addEventListener("click", () => {

    localStorage.setItem("xp", xp);

    localStorage.setItem("level", level);

});
/* =========================
   AI TUTOR
========================= */

const aiInput =
document.getElementById("aiInput");

const aiBtn =
document.getElementById("aiBtn");

aiBtn.addEventListener("click", () => {

    let question =
    aiInput.value.toLowerCase();

    if(question.includes("html")){

        alert(
        "HTML is used to create website structure."
        );

    }

    else if(question.includes("css")){

        alert(
        "CSS is used to design and style websites."
        );

    }

    else if(question.includes("javascript")){

        alert(
        "JavaScript makes websites interactive."
        );

    }

    else if(question.includes("button")){

        alert(
        "<button> creates a clickable button."
        );

    }

    else if(question.includes("div")){

        alert(
        "<div> is a container used to group elements."
        );

    }

    else{

        alert(
        "Sorry, I don't know this yet."
        );

    }

});
/* =========================
   QUIZ SYSTEM
========================= */

const quizBtns =
document.querySelectorAll(".quiz-btn");

quizBtns.forEach((btn) => {

    btn.addEventListener("click", () => {

        if(
            btn.innerText ===
            "Hyper Text Markup Language"
        ){

            alert(
            "✅ Correct Answer! +20 XP"
            );

            xp += 20;

            if(xp >= 100){

                xp = 0;
                level++;

                alert(
                "🏆 Level Up!"
                );

            }

            updateUI();

        }

        else{

            alert(
            "❌ Wrong Answer"
            );

        }

    });

});
/* =========================
   ACHIEVEMENTS
========================= */

const firstAchievement =
document.getElementById(
"firstAchievement"
);

let achievementUnlocked =
false;

gainBtn.addEventListener(
"click",
() => {

    if(!achievementUnlocked){

        achievementUnlocked = true;

        firstAchievement.innerText =
        "🏅 First Lesson Unlocked";

        firstAchievement.classList.add(
        "unlocked"
        );

        alert(
        "🎉 Achievement Unlocked!"
        );

    }

});