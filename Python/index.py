# import cv2
# import mediapipe as mp
# import numpy as np
# import screen_brightness_control as sbc  # Brightness Control Library

# # Mediapipe hand detection setup
# mpHands = mp.solutions.hands
# hands = mpHands.Hands()
# mpDraw = mp.solutions.drawing_utils

# cap = cv2.VideoCapture(0)

# while True:
#     success, img = cap.read()
#     imgRGB = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
#     results = hands.process(imgRGB)

#     if results.multi_hand_landmarks:
#         for handLms in results.multi_hand_landmarks:
#             lmList = []
#             for id, lm in enumerate(handLms.landmark):
#                 h, w, c = img.shape
#                 cx, cy = int(lm.x * w), int(lm.y * h)
#                 lmList.append((cx, cy))
            
#             if lmList:
#                 x1, y1 = lmList[4]   # Thumb
#                 x2, y2 = lmList[8]   # Index Finger
#                 cv2.circle(img, (x1,y1), 10, (255,0,0), cv2.FILLED)
#                 cv2.circle(img, (x2,y2), 10, (255,0,0), cv2.FILLED)
#                 cv2.line(img, (x1,y1), (x2,y2), (0,255,0), 3)

#                 length = np.linalg.norm(np.array([x2-x1, y2-y1]))

#                 # Map hand distance to brightness (0-100)
#                 brightness = np.interp(length, [30, 200], [0, 100])
#                 sbc.set_brightness(int(brightness))

#                 # Show brightness value
#                 cv2.putText(img, f'Brightness: {int(brightness)}%', (10, 50),
#                             cv2.FONT_HERSHEY_SIMPLEX, 1, (255, 255, 0), 2)

#     cv2.imshow("Brightness Hand Control", img)
#     if cv2.waitKey(1) & 0xFF == ord('q'):
#         break






import cv2
from deepface import DeepFace
import pygame
import os
import random

# Pygame init
pygame.mixer.init()

# Music folders
music_path = "music/"
moods = ["happy", "sad", "neutral"]

def play_music(mood):
    folder = os.path.join(music_path, mood)
    songs = os.listdir(folder)
    if songs:
        song = random.choice(songs)
        pygame.mixer.music.load(os.path.join(folder, song))
        pygame.mixer.music.play()
        print(f"Playing {song} for mood: {mood}")

# Webcam capture
cap = cv2.VideoCapture(0)

while True:
    ret, frame = cap.read()
    if not ret:
        break
    
    try:
        analysis = DeepFace.analyze(frame, actions=['emotion'], enforce_detection=False)
        emotion = analysis['dominant_emotion']
        print("Detected Mood:", emotion)
        
        # Map emotions to our folders
        if emotion in ["happy", "surprise"]:
            mood = "happy"
        elif emotion in ["sad", "angry", "fear"]:
            mood = "sad"
        else:
            mood = "neutral"
        
        # Play music
        if not pygame.mixer.music.get_busy():
            play_music(mood)
            
    except Exception as e:
        print(e)
    
    # Display webcam
    cv2.imshow('Mood Music Player', frame)
    
    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()
pygame.mixer.music.stop()
