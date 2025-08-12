from flask import Flask, request, jsonify, send_from_directory
from agent import Me, push
import markdown as md

app = Flask(__name__, static_folder='.', static_url_path='')
me = Me()

@app.route("/")
def home():
    return send_from_directory(".", "index.html")

@app.route("/notify", methods=["POST"])
def notify():
    data = request.get_json()
    text = data.get("message")

    if not text:
        return jsonify({"error": "Text is required"}), 400

    try:
        push(text)
        return jsonify({"status": "Notification sent"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json()
    message = data.get("message")
    if not message:
        return jsonify({"error": "Message is required"}), 400

    try:
        reply = me.chat(message, history=[])
        html = md.markdown(reply)
        return jsonify({"html": html, "raw": reply})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(debug=True)
