AI PLANT DOCTOR - WEBSITE REPLACEMENT

1. Keep a backup of your existing Website folder.
2. Extract this ZIP.
3. Copy the contents of the extracted Website folder into your project Website folder,
   keeping this structure:
      Website/
        app.py
        templates/index.html
        static/style.css
        static/script.js
4. Open PowerShell in the Website folder and run:
      python app.py
5. Visit:
      http://127.0.0.1:5000

IMAGE UPLOAD:
- JPG/JPEG/PNG supported.
- Maximum 10 MB.
- Browser preview is displayed before upload.
- The Colab API resizes the image to 160x160 before CNN prediction.
- Manual image compression is not required.

IMPORTANT API NOTE:
The script.js currently uses:
https://handwork-trade-panama.ngrok-free.dev
If the Colab runtime or ngrok tunnel restarts, copy the new public URL from Colab
(without /predict) and replace API_BASE_URL at the top of static/script.js.
Keep the Colab runtime and Flask API cell running while testing predictions.
