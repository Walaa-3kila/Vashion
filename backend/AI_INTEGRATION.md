# 📚 AI Integration Guide for Vashion Backend

## Overview

The Vashion Backend integrates with an AI service to extract body measurements from user images. This enables two ways of adding measurements:

### 1️⃣ Manual Entry

User enters measurements manually (height, weight, chest, waist, hips)

### 2️⃣ Image Upload

User uploads a photo → AI extracts measurements automatically

---

## 🤖 AI Service Architecture

```
Flutter App (Frontend)
       ↓
Node.js Backend (Port 5000)
       ↓
Python AI Service (Port 5001)
       ↓
ML Model for Body Measurement Detection
```

---

## 🔧 Setup AI Service

### Prerequisites

```bash
pip install flask
pip install opencv-python-headless
pip install pillow
pip install numpy
```

### Create AI Service (ai_service_sample.py)

```python
from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route('/health', methods=['GET'])
def health():
    return jsonify({'status': 'OK'}), 200

@app.route('/predict', methods=['POST'])
def predict():
    if 'image' not in request.files:
        return jsonify({'error': 'No image'}), 400

    # TODO: Implement ML model here
    measurements = {
        "height": 170,
        "weight": 65,
        "chest": 90,
        "waist": 75,
        "hips": 95
    }

    return jsonify(measurements), 200

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001, debug=True)
```

### Run AI Service

```bash
python ai_service_sample.py
```

Service will be available at: `http://localhost:5001`

---

## 📡 Communication Protocol

### Request from Backend to AI

```
POST http://localhost:5001/predict
Content-Type: multipart/form-data

file: <binary_image_data>
```

### Response from AI

```json
{
  "height": 170,
  "weight": 65,
  "chest": 90,
  "waist": 75,
  "hips": 95
}
```

---

## 🔌 Backend Integration

### 1. Configuration (.env)

```env
AI_SERVICE_URL=http://localhost:5001
```

### 2. AI Service Module (ai.service.js)

The backend has a built-in service to communicate with AI:

```javascript
const aiService = require("./src/services/ai.service");

// Get measurements from image
const measurements = await aiService.getMeasurementsFromImage(imagePath);

// Check AI Health
const isHealthy = await aiService.healthCheck();

// Test Connection
const isConnected = await aiService.testConnection();
```

### 3. Backend Endpoint for Image Upload

```javascript
// File: src/controllers/measurement.controller.js

exports.uploadImageForMeasurements = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!req.file) {
      return res.status(400).json({ message: "No image file provided" });
    }

    // Call AI service
    const measurements = await aiService.getMeasurementsFromImage(
      req.file.path,
    );

    // Save to database
    const measurementId = await Measurement.create(
      userId,
      measurements.height,
      measurements.weight,
      measurements.chest,
      measurements.waist,
      measurements.hips,
      "image",
    );

    res.status(201).json({
      message: "Measurements extracted and saved successfully",
      measurementId,
      measurements,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error processing image", error: error.message });
  }
};
```

---

## 📱 Frontend Usage (Flutter)

### 1. Register User

```dart
POST /api/users/register
{
  "userName": "Ahmed",
  "email": "ahmed@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

### 2. Add Measurements Manually

```dart
POST /api/measurements/user/1/manual
Headers: Authorization: Bearer <token>
{
  "height": 170,
  "weight": 65,
  "chest": 90,
  "waist": 75,
  "hips": 95
}
```

### 3. Upload Image for AI Extraction

```dart
POST /api/measurements/user/1/upload-image
Headers: Authorization: Bearer <token>
Body: multipart/form-data
  - image: <file>
```

### 4. Generate Avatar

```dart
POST /api/avatars/user/1/generate
Headers: Authorization: Bearer <token>
```

### 5. View Avatar

```dart
GET /api/avatars/user/1/latest
Headers: Authorization: Bearer <token>
```

### 6. Try-On Product

```dart
POST /api/try-on
Headers: Authorization: Bearer <token>
{
  "userId": 1,
  "productId": 1,
  "avatarId": 1,
  "resultUrl": "http://..."
}
```

---

## 🛠️ Troubleshooting

### AI Service Not Connecting

Check if AI service is running:

```bash
curl http://localhost:5001/health
```

Expected response:

```json
{ "status": "OK" }
```

### Image Upload Failing

- Check file size (max 10MB)
- Supported formats: JPEG, PNG
- Check upload folder permissions

### No Measurements Extracted

- Verify AI service health
- Check image quality
- Review AI service logs

---

## 📊 Measurement Extraction Flow

```
User Upload Image
    ↓
Backend receives image → Multer saves temp file
    ↓
Backend calls AI Service → POST /predict
    ↓
AI Service processes image
    ↓
AI returns measurements JSON
    ↓
Backend validates response
    ↓
Backend saves to database (measurements table)
    ↓
Backend generates avatar based on measurements
    ↓
Response sent to frontend with success
    ↓
Frontend displays avatar and allows try-on
```

---

## ✅ Testing with cURL

### Health Check

```bash
curl http://localhost:5001/health
```

### Upload Image for AI Processing

```bash
curl -X POST http://localhost:5001/predict \
  -F "image=@/path/to/image.jpg"
```

### Backend Measurement Upload

```bash
curl -X POST http://localhost:5000/api/measurements/user/1/upload-image \
  -H "Authorization: Bearer <token>" \
  -F "image=@/path/to/image.jpg"
```

---

## 📝 AI Service Implementation Tips

1. **Pose Detection**: Use OpenPose or OpenCV for body detection
2. **Measurement Calculation**: Use distance formulas between detected body points
3. **Error Handling**: Return proper error messages if detection fails
4. **Optimization**: Cache models for faster inference
5. **Validation**: Verify measurements are within reasonable ranges

---

## 🔐 Security Considerations

1. Validate image files on both frontend and backend
2. Use HTTPS in production
3. Implement rate limiting on AI endpoints
4. Store uploaded images securely
5. Implement authentication on AI service (optional)

---

## 🚀 Next Steps

1. ✅ Backend is ready
2. ⏳ Implement AI service with ML model
3. ⏳ Connect frontend with backend APIs
4. ⏳ Test end-to-end flow
5. ⏳ Deploy to production

---

**Happy Building! 🎨👕**
