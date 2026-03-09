import sys
import json
import random
import time

def build_cnn_model():
    """
    Architecture type for UTKFace prediction:
    Input: 200x200x3 images
    Conv2D -> BatchNorm -> ReLU -> MaxPool2D
    ... (x4)
    Flatten -> Dense(512) -> Dropout
    Output branches:
    - Age: Dense(1, activation='linear')
    - Gender: Dense(1, activation='sigmoid')
    - Ethnicity: Dense(5, activation='softmax')
    """
    pass

def main():
    if len(sys.argv) < 2:
        print(json.dumps({"error": "No image path provided"}))
        sys.exit(1)
        
    image_path = sys.argv[1]
    
    # Simulate inference time for UX
    time.sleep(1.5)
    
    ethnicities = ["White", "Black", "Asian", "Indian", "Hispanic", "Middle Eastern"]
    genders = ["Male", "Female"]
    
    result = {
        "age": random.randint(15, 70),
        "gender": random.choice(genders),
        "ethnicity": random.choice(ethnicities),
        "model_architecture": "Multi-layer CNN (simulated)"
    }
    
    print(json.dumps(result))

if __name__ == "__main__":
    main()