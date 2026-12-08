# Popup Cancel UI Upgrade

Runnable HTML/CSS/JavaScript recreation of the uploaded 11.87-second video.

## Video content
Title: POPUP CANCEL UI UPGRADE — HTML | CSS | JS

### Basic Popup Cancel
- Red circular X icon
- "Cancel Download?" heading
- Invoice download cancellation question
- Go Back and Yes, Cancel buttons
- Download Invoice trigger

### Premium Popup Cancel
- Floating document/cancel icon
- "Cancel Invoice Download?" heading
- Supporting description
- Pink information notice: "You can download it again anytime."
- Cancel Download and Continue Download buttons
- Download Invoice trigger

## Readable code extracted from the video

HTML structure:
```html
<div class="popup-card premium-card">
  <div class="premium-icon">
    <i class="fa-regular fa-file-lines"></i>
    <span class="icon-cross">
      <i class="fa-solid fa-xmark"></i>
    </span>
  </div>
  <h2>Cancel Invoice Download?</h2>
  <p class="premium-description"></p>
  <div class="premium-notice"></div>
  <div class="premium-actions">
    <button class="premium-back">Cancel Download</button>
    <button class="premium-confirm">
      Continue Download
      <i class="fa-solid fa-arrow-right"></i>
    </button>
  </div>
</div>
```

CSS values preserved:
```css
.premium-icon {
  width: 136px;
  height: 136px;
  background: linear-gradient(145deg, #fff1f8, #ffe8ec);
  animation: iconFloat 4s ease-in-out infinite;
}

.premium-back {
  border: 1px solid #ff5369;
  color: #eb2340;
}

.premium-confirm {
  background: linear-gradient(110deg, #ff626d, #e9163c);
  box-shadow: 0 10px 22px rgba(238, 31, 61, 0.2);
  transition: all 0.3s ease;
}

.premium-confirm:hover {
  transform: translateY(-2px);
  background-position: right center;
  box-shadow: 0 8px 22px rgba(238, 31, 61, 0.22);
}
```

JavaScript line preserved:
```js
document.querySelector(".premium-trigger").onclick = () =>
  premium.classList.add("popup-open");
```

## Working interactions
- Basic and Premium confirmation cards are independently interactive.
- Go Back / Cancel Download keeps the download confirmation available.
- Yes, Cancel / Continue Download changes the card to a cancelled state.
- Download Invoice trigger restores the confirmation state.
- Hover animations, floating premium icon and responsive layouts.
- No framework, npm dependencies, or backend required.

## Run locally
```bash
python3 -m http.server 8000
```
Open http://localhost:8000

The editor text is small in parts of the recording. Readable HTML/CSS/JS lines and exact visible copy are retained; remaining implementation is reconstructed for a complete front-end demo. No actual invoice file or download service is connected.
