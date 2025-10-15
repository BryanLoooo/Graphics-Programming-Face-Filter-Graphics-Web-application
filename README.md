# 🎨 Graphics Programming Final Assignment

An interactive graphics application built with **p5.js** that captures live webcam input and applies **image segmentation**, **color space conversion**, and **face detection** in real-time.  
The project demonstrates advanced use of color channels, filters, and pixel manipulation techniques.

---

## 🧩 Overview

This assignment captures an image from a video feed and applies a series of visual processing algorithms.  
Users can manipulate **RGB, CMYK, and HSL color intensities** using sliders and explore image segmentation effects through dedicated control buttons.

The project showcases:
- Real-time **image capture and buffering**  
- **Color channel isolation** (Red, Green, Blue)
- **Grayscale transformation**
- **CMYK and HSL color space conversion**
- **Pixelation and blur filters**
- **Dual-face detection rendering**

---

## 🧠 Key Features

| Feature | Description |
|----------|-------------|
| **Image Capture** | Takes a live snapshot from the webcam and stores it as a buffer image. |
| **Grayscale Filter** | Computes average RGB values to create a grayscale version of the image. |
| **Color Channel Segmentation** | Isolates and displays individual RGB channels with adjustable intensity. |
| **CMYK & HSL Conversion** | Converts RGB images into CMYK and HSL color spaces using normalization formulas. |
| **Slider Controls** | Adjusts color intensity dynamically for all channels and conversions. |
| **Face Detection** | Detects faces in real-time and applies color filters or grayscale effects selectively. |
| **Interactive UI** | Buttons toggle different visual effects and filter channels on demand. |

---

## 🧮 Algorithms Used

### 1️⃣ Grayscale Conversion
- Extracts RGB values per pixel.  
- Calculates average intensity = `(R + G + B) / 3`.  
- Updates pixel colors to uniform grayscale tone.

### 2️⃣ RGB Segmentation
- Selectively displays one color channel at a time.
- Intensity controlled by sliders.

### 3️⃣ CMYK Color Space Conversion
- Uses normalized RGB values to compute Cyan, Magenta, Yellow, and Black components.
- Updates pixel data to simulate printing color output.

### 4️⃣ HSL Color Conversion
- Normalizes RGB values.
- Recomputes **Hue**, **Saturation**, and **Lightness** for artistic color transformation.

### 5️⃣ Dual Face Detection
- Implements `objectdetect.frontalface` classifier.
- Displays separate face detections on two parts of the canvas for comparison.

---

## 🖥️ Technologies Used

| Component | Description |
|------------|-------------|
| **Language** | JavaScript (p5.js) |
| **Libraries** | objectdetect.js for face detection |
| **Environment** | Web-based (runs in browser) |
| **Graphics Framework** | p5.js Canvas and Pixel API |

---

## 🕹️ Controls

| Control | Description |
|----------|-------------|
| **Red/Green/Blue Sliders** | Adjust intensity for RGB channels |
| **CMYK Slider** | Adjusts CMYK color transformation strength |
| **HSL Slider** | Controls saturation and hue |
| **Buttons** | Apply different effects (grayscale, blur, pixelate, etc.) |
| **Take Photo** | Captures a still frame from webcam feed |

---

## 🧩 Example Output

The app displays multiple variations of the same captured image:
1. RGB channels segmented individually.  
2. Grayscale and blur filters applied.  
3. CMYK and HSL conversions visualized.  
4. Dual-face detection showcasing localized filtering.

---

## ⚙️ Setup & Execution

1. Clone the repository:
   ```bash
   git clone https://github.com/BryanLoooo/Graphics-Programming-Face-Filter-Graphics-Web-application.git
   cd Graphics-Programming-Assignment

2. Open the project in a local server (using VS Code Live Server or Python’s HTTP server):

python -m http.server

3. Open your browser and navigate to:

http://localhost:8000
