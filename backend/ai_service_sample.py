"""
🤖 AI Service for Vashion
Measurement Extraction from Image using Python

This is a sample AI service that should be running separately on port 5001
to communicate with the Node.js backend on port 5000.

Requirements:
- Flask or FastAPI
- OpenCV or PIL
- Your ML model for body measurement detection

Installation:
pip install flask opencv-python-headless pillow numpy

Run:
python ai_service.py
"""

from flask import Flask, request, jsonify
import os
from datetime import datetime

app = Flask(__name__)
app.config['MAX_CONTENT_LENGTH'] = 10 * 1024 * 1024  # 10MB limit
app.config['UPLOAD_FOLDER'] = 'uploads'

# Create uploads folder if it doesn't exist
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)


@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({
        'status': 'OK',
        'message': 'AI Service is running',
        'timestamp': datetime.now().isoformat()
    }), 200


@app.route('/predict', methods=['POST'])
def predict():
    """
    Main endpoint to extract measurements from image
    
    Expected Request:
    - Content-Type: multipart/form-data
    - file: image file (JPEG, PNG)
    
    Returns:
    {
        "height": 170,           # in cm
        "weight": 65,            # in kg (optional)
        "chest": 90,             # in cm
        "waist": 75,             # in cm
        "hips": 95               # in cm
    }
    """
    try:
        # Check if image is provided
        if 'image' not in request.files:
            return jsonify({'error': 'No image file provided'}), 400
        
        file = request.files['image']
        
        if file.filename == '':
            return jsonify({'error': 'No selected file'}), 400
        
        # Validate file type
        allowed_extensions = {'jpg', 'jpeg', 'png'}
        if not (file.filename.split('.')[-1].lower() in allowed_extensions):
            return jsonify({'error': 'Only JPEG and PNG files are allowed'}), 400
        
        # TODO: Implement your ML model here
        # 1. Load the image
        # 2. Process with your ML model
        # 3. Extract measurements
        
        # For now, return sample measurements
        measurements = {
            "height": 170,
            "weight": 65,
            "chest": 90,
            "waist": 75,
            "hips": 95
        }
        
        return jsonify(measurements), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/predict-detailed', methods=['POST'])
def predict_detailed():
    """
    Advanced endpoint with more detailed measurements
    Returns additional body measurements for better fitting
    """
    try:
        if 'image' not in request.files:
            return jsonify({'error': 'No image file provided'}), 400
        
        file = request.files['image']
        
        # TODO: Implement detailed measurement extraction
        measurements = {
            "height": 170,
            "weight": 65,
            "chest": 90,
            "waist": 75,
            "hips": 95,
            "shoulder": 38,
            "arm_length": 60,
            "sleeve_length": 58,
            "inseam": 78,
            "body_type": "hourglass"
        }
        
        return jsonify(measurements), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/batch-predict', methods=['POST'])
def batch_predict():
    """
    Batch prediction endpoint for multiple images
    """
    try:
        if 'images' not in request.files:
            return jsonify({'error': 'No images provided'}), 400
        
        files = request.files.getlist('images')
        results = []
        
        for file in files:
            # Process each image
            measurements = {
                "height": 170,
                "weight": 65,
                "chest": 90,
                "waist": 75,
                "hips": 95
            }
            results.append({
                "filename": file.filename,
                "measurements": measurements
            })
        
        return jsonify({"results": results}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500


if __name__ == '__main__':
    print("\n" + "="*50)
    print("🤖 AI SERVICE FOR VASHION")
    print("="*50)
    print("\n✅ AI Service running on http://localhost:5001")
    print("\n📍 Endpoints:")
    print("   • POST /predict - Extract measurements from image")
    print("   • POST /predict-detailed - Get detailed measurements")
    print("   • POST /batch-predict - Process multiple images")
    print("   • GET /health - Service health check")
    print("\n" + "="*50 + "\n")
    
    app.run(
        host='0.0.0.0',
        port=5001,
        debug=True
    )
