from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from ultralytics import YOLO
from utils.image_utils import bytes_to_image
import uuid

app = FastAPI(title="AerialEye AI Service")

# Allow Node.js backend to call this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load YOLO model ONCE at startup
model = YOLO("model/yolov8.pt")

@app.get("/")
def health_check():
    return {"status": "AI Service Running"}

@app.post("/detect")
async def detect_objects(file: UploadFile = File(...)):
    """
    Receives image -> runs YOLO -> returns detections
    """
    image_bytes = await file.read()
    image = bytes_to_image(image_bytes)

    results = model(image)

    detections = []

    for result in results:
        boxes = result.boxes
        if boxes is None:
            continue

        for box in boxes:
            x1, y1, x2, y2 = map(int, box.xyxy[0])
            confidence = float(box.conf[0])
            class_id = int(box.cls[0])
            label = model.names[class_id]

            detections.append({
                "id": str(uuid.uuid4()),
                "type": label,
                "confidence": round(confidence * 100, 2),
                "bbox": {
                    "x": x1,
                    "y": y1,
                    "width": x2 - x1,
                    "height": y2 - y1
                },
                "riskLevel": "High" if confidence >= 0.8 else "Medium"
            })

    return {
        "count": len(detections),
        "detections": detections
    }
