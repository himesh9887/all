# import speech_recognition as sr
# import pyttsx3
# import pywhatkit
# import os
# import webbrowser

# # Text to Speech
# engine = pyttsx3.init()
# engine.setProperty('rate', 150)  # Speed
# engine.setProperty('volume', 1.0)  # Volume

# def speak(text):
#     print(f"Assistant: {text}")
#     engine.say(text)
#     engine.runAndWait()

# # Speech to Text
# def listen_command():
#     listener = sr.Recognizer()
#     with sr.Microphone() as source:
#         print("Listening...")
#         listener.adjust_for_ambient_noise(source)
#         audio = listener.listen(source)

#     try:
#         command = listener.recognize_google(audio)
#         print(f"You said: {command}")
#         return command.lower()
#     except:
#         speak("Sorry, I didn't get that.")
#         return ""

# # Main Functionality
# def run_voice_assistant():
#     speak("Hello, how can I help you?")
#     command = listen_command()

#     if "open notepad" in command:
#         speak("Opening Notepad")
#         os.system("notepad.exe")

#     elif "open chrome" in command:
#         speak("Opening Chrome")
#         chrome_path = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"
#         os.startfile(chrome_path)

#     elif "open youtube" in command:
#         speak("Opening YouTube")
#         webbrowser.open("https://youtube.com")

#     elif "search" in command:
#         search_term = command.replace("search", "")
#         speak(f"Searching {search_term}")
#         pywhatkit.search(search_term)

#     elif "play" in command:
#         song = command.replace("play", "")
#         speak(f"Playing {song}")
#         pywhatkit.playonyt(song)

#     else:
#         speak("Sorry, I don't understand that.")

# if __name__ == "__main__":
#     run_voice_assistant()



import cv2
import mediapipe as mp
import numpy as np
from ctypes import cast, POINTER
from comtypes import CLSCTX_ALL
from pycaw.pycaw import AudioUtilities, IAudioEndpointVolume

# Volume control setup
devices = AudioUtilities.GetSpeakers()
interface = devices.Activate(IAudioEndpointVolume._iid_, CLSCTX_ALL, None)
volume = cast(interface, POINTER(IAudioEndpointVolume))
volRange = volume.GetVolumeRange()
minVol, maxVol = volRange[0], volRange[1]

# Mediapipe hand detection setup
mpHands = mp.solutions.hands
hands = mpHands.Hands()
mpDraw = mp.solutions.drawing_utils

cap = cv2.VideoCapture(0)

while True:
    success, img = cap.read()
    imgRGB = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    results = hands.process(imgRGB)

    if results.multi_hand_landmarks:
        for handLms in results.multi_hand_landmarks:
            lmList = []
            for id, lm in enumerate(handLms.landmark):
                h, w, c = img.shape
                cx, cy = int(lm.x * w), int(lm.y * h)
                lmList.append((cx, cy))
            
            if lmList:
                x1, y1 = lmList[4]   # Thumb
                x2, y2 = lmList[8]   # Index Finger
                cv2.circle(img, (x1,y1), 10, (255,0,0), cv2.FILLED)
                cv2.circle(img, (x2,y2), 10, (255,0,0), cv2.FILLED)
                cv2.line(img, (x1,y1), (x2,y2), (0,255,0), 3)

                length = np.linalg.norm(np.array([x2-x1, y2-y1]))
                vol = np.interp(length, [30, 200], [minVol, maxVol])
                volume.SetMasterVolumeLevel(vol, None)

    cv2.imshow("Volume Hand Control", img)
    if cv2.waitKey(1) & 0xFF == ord('q'):
        break



