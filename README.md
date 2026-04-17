# 🔐 DES Feistel Cipher — Cinematic Visualizer

> **Created by: Sineha**

A highly interactive, movie-quality educational visualization tool designed to break down the complex **16-round Feistel network** of the Data Encryption Standard (DES). This application is a fully functional cryptographic engine built entirely within a single HTML file, aimed at helping students, researchers, and cryptography enthusiasts visually comprehend every micro-operation of block cipher encryption.

---

## ✨ Key Features & Ideas

- **Cinematic Network Overview:** Watch your data visually flow down a robust 16-round timeline. See explicit visual representations of the straight L-wires and diagonal crossing R-wires, complete with neon particle animations to represent data transfer.
- **Deep-Dive F-Function Pipeline:** The core of DES is the F-function. This app breaks it down into granular, animated stages:
  - **Expansion (E-Table):** See 32 bits expand into 48 bits, with duplicated bits explicitly highlighted.
  - **XOR Merge:** Watch the subkey and the data get XORed together bit-by-bit.
  - **S-Box Matrix Navigation:** A real-time 4×16 matrix that shows how your 6-bit inputs independently map to specific rows and columns to generate the 4-bit output.
  - **P-Box & Final Swap:** A dedicated visualization demonstrating the critical `L ↔ R` wire swap occurring at the end of each round (including the final 16th round swap prior to the Final Permutation).
- **Multi-Block PKCS#7 Engine:** This is not just a UI mockup. It’s a literal implementation of the FIPS 46-3 standard. It accepts full sentences, automatically applies standard PKCS#7 padding, and processes your data block-by-block. 
- **Time-Travel Scrubber:** Use the playback features to jump to specific rounds, step backward, or pause to inspect the bit-level states exactly when you need to. 
- **Robust File I/O:** Upload `.txt` files containing your keys or plaintext. Export the mathematically accurate Ciphertext output directly to your local file system as correctly formatted raw text bytes.

---

## 🛠️ Setup & Installation

Because accessibility and ease of use were the main goals of this visualizer, there is **zero build pipeline required.** No `Node.js`, no `npm install`, and no local servers needed.

1. **Download/Clone the repository** to your local machine.
2. Locate the main file: `index.html`
3. **Double-click `index.html`** to open it in any modern web browser (Google Chrome, Firefox, Microsoft Edge, or Safari).

*That's it!* The application uses React and Babel via secure CDNs to compile the user interface dynamically in your browser.

---

## 📖 How to Use the App

### 1. The Start Screen
When you launch the app, you will be greeted by the cinematic start screen. 
- Click **Instructions** to review basic operations.
- Click **Get Started** to enter the workspace.

### 2. Formulating Your Input
- **Mode Toggle:** At the top left, choose whether you want to **🔒 Encrypt** or **🔓 Decrypt**.
- **Data Input:** Type plain English sentences, or switch the toggle to **HEX** to test specific cryptographic blocks manually. Alternatively, click **📂 TXT** to upload a large payload from a text file.
- **Key Input:** Provide a 64-bit Hexadecimal key (e.g., `133457799BBCDFF1`). 

### 3. Running the Visualization
Once your input is valid, click the main **Encrypt/Decrypt** button.
- The top-right controls allow you to change the animation speed (🐢 Slow, ▶ Normal, ⚡ Fast).
- Watch the right-side **Step Log** record every cryptographic operation in real-time.

### 4. Exploring the Data
- Click on any round number at the bottom **ROUNDS** timeline to instantly snap the visualizer to that state. 
- In the center-bottom **F-Function Detail** menu, flip through the tabs (`EXPAND`, `XOR KEY`, `S-BOXES`, `SWAP`) to view the mathematical transformations specific to the currently selected round. 
- Expand the **Output** area on the left to copy your final hex cipher, or click **⬇ Download Ciphertext.txt** to save it securely.

<br>

---
*Built with ❤️ for cryptography education.*
