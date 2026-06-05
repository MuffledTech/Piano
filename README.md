# 🎹 Virtual Piano (Flask Web App)

A simple interactive **Virtual Piano web application** built using **Flask, HTML, CSS, and JavaScript**. Users can play piano notes by clicking on keys or using their keyboard.

---

## 🚀 Features

- 🎹 Interactive piano keyboard (white + black keys)
- ⌨️ Play notes using computer keyboard keys
- 🖱️ Click-to-play support with mouse
- 🔊 Audio playback for each note
- 🎨 Visual key press animation
- ⚡ Lightweight Flask backend

---

## 🛠️ Tech Stack

- **Backend:** Flask (Python)
- **Frontend:** HTML, CSS, JavaScript
- **Audio:** MP3 sound files for notes

---

## 📁 Project Structure

project-folder/
│
├── app.py
├── templates/
│   └── index.html
│
├── static/
│   ├── css/
│   │   └── style.css
│   │
│   ├── js/
│   │   └── piano.js
│   │
│   └── sounds/
│       ├── C.mp3
│       ├── D.mp3
│       ├── E.mp3
│       ├── F.mp3
│       ├── G.mp3
│       ├── A.mp3
│       ├── B.mp3
│       └── (other sharp notes)

---

## ⚙️ Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/your-username/virtual-piano.git
cd virtual-piano
```

### 2. Create virtual environment (optional but recommended)
```bash
python -m venv venv
source venv/bin/activate   # Mac/Linux
venv\Scripts\activate      # Windows
```

### 3. Install Flask
```bash
pip install flask
```

### 4. Run the application
```bash
python app.py
```

### 5. Open in browser
http://127.0.0.1:5000/

---

## 🎮 Controls

Keyboard Mapping:

A → C
S → D
D → E
F → F
G → G
H → A
J → B
W → C#
E → D#
T → F#
Y → G#
U → A#

---

## 📸 Preview

(Add a screenshot or GIF of your project here)

---

## 🎯 How It Works

- Flask serves the main index.html page.
- Each piano key has a data-note attribute.
- JavaScript listens for mouse clicks and keyboard events.
- Matching MP3 files are played from /static/sounds/.
- CSS handles layout and animations.

---

## 🔊 Adding More Sounds

1. Add MP3 files into static/sounds/
2. Update HTML data-note attributes
3. Add mappings in piano.js

---

## 🧑‍💻 Author

Suresh Nepali

---

## 📜 License
MIT
This project is open-source and free to use for learning purposes.
