from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # allow frontend to talk to backend

@app.route("/predict", methods=["POST"])
def predict():
    if "image" not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    # Dummy response for 75% completion
    return jsonify({
        "prediction": "Normal",
        "confidence": 0.90
    })

if __name__ == "__main__":
    app.run(debug=True)
