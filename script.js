// 1. Find the main heading
const heading = document.querySelector("h1");
heading.textContent = "BioBridge AI - JavaScript Connected!";

// 2. Find the language buttons and display
const languageButtons = document.querySelectorAll(".languageButton");
const languageDisplay = document.querySelector("#selectedLanguage");

// 3. Find the topic input and Explain button
const topicInput = document.querySelector("#scienceTopic");
const explainButton = document.querySelector("#explainButton");

// 4. Find the explanation paragraph
const explanationText = document.querySelector("#explanationText");

// 5. Make language buttons work
languageButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const language = button.dataset.language;

        languageDisplay.textContent = "Selected language: " + language;

    });

});

// 6. Make the Explain button work
explainButton.addEventListener("click", function () {

    const topic = topicInput.value.trim();
    const language = languageDisplay.textContent;

    if (topic === "") {
        explanationText.textContent =
            "Please enter a science topic first.";
        return;
    }

    if (language.includes("Urdu")) {

        explanationText.textContent =
            topic + " زندگی کے نظام کو سمجھنے کے لیے سائنس کا ایک اہم موضوع ہے۔";

    } else if (language.includes("Pashto")) {

        explanationText.textContent =
            topic + " د ژوند د سیستم د پوهېدو لپاره د ساینس یوه مهمه موضوع ده.";

    } else {

        explanationText.textContent =
            topic + " is an important science topic. It helps us understand how living systems work.";

    }

});