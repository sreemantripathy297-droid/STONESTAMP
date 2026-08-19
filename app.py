from flask import Flask, render_template, request, jsonify
from transliterator import transliterate

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.htm")


@app.route("/transliterate", methods=["POST"])
def convert_text():

    data = request.get_json()

    text = data.get("text", "")

    result = transliterate(text)

    return jsonify({
        "original": text,
        "devanagari": result
    })


if __name__ == "__main__":
    app.run(debug=True)