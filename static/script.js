const sourceText = document.getElementById("sourceText");
const convertButton = document.getElementById("convertButton");
const output = document.getElementById("output");


convertButton.addEventListener("click", async function () {

    const text = sourceText.value;

    const response = await fetch("/transliterate", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            text: text
        })

    });


    const data = await response.json();

    output.textContent = data.devanagari;

});