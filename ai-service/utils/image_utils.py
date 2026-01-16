import cv2
import numpy as np

def bytes_to_image(image_bytes: bytes):
    """
    Convert raw bytes to OpenCV image
    """
    np_img = np.frombuffer(image_bytes, np.uint8)
    img = cv2.imdecode(np_img, cv2.IMREAD_COLOR)
    return img
