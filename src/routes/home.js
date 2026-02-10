export default async function homeRoutes(fastify) {
  fastify.get("/", async (request, reply) => {
    reply.type("text/html").send(/*html*/ `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Compressio - Image Compressor API</title>
  <link rel="icon" type="image/jpeg" href="https://res.cloudinary.com/cnq-first/image/upload/v1699104437/Abdul_dekwwr.jpg">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #0a0a0a; color: #e0e0e0; min-height: 100vh; display: flex; flex-direction: column; align-items: center; padding: 40px 20px; }
    h1 { font-size: 2.5rem; margin-bottom: 8px; }
    h1 span { color: #fff; }
    .subtitle { color: #888; margin-bottom: 40px; }
    .container { max-width: 600px; width: 100%; }
    .card { background: #141414; border: 1px solid #2a2a2a; border-radius: 12px; padding: 32px; margin-bottom: 24px; }
    .card h2 { font-size: 1.2rem; margin-bottom: 20px; color: #fff; }
    .drop-zone { border: 2px dashed #333; border-radius: 8px; padding: 40px; text-align: center; cursor: pointer; transition: border-color 0.2s; }
    .drop-zone:hover, .drop-zone.dragover { border-color: #555; }
    .drop-zone p { color: #888; }
    .drop-zone input { display: none; }
    .options { display: flex; gap: 12px; margin-top: 20px; flex-wrap: wrap; }
    .options label { font-size: 0.85rem; color: #aaa; }
    .options input, .options select { background: #1e1e1e; border: 1px solid #333; color: #fff; padding: 8px 12px; border-radius: 6px; width: 100%; margin-top: 4px; }
    .option-group { flex: 1; min-width: 120px; }
    button { background: #fff; color: #000; border: none; padding: 12px 24px; border-radius: 8px; font-size: 1rem; cursor: pointer; width: 100%; margin-top: 20px; transition: background 0.2s; font-weight: 600; }
    button:hover { background: #d4d4d4; }
    button:disabled { background: #222; color: #555; cursor: not-allowed; }
    .result { margin-top: 20px; padding: 16px; background: #1a1a1a; border: 1px solid #2a2a2a; border-radius: 8px; display: none; }
    .result.show { display: block; }
    .result .stats { display: flex; justify-content: space-between; margin-bottom: 12px; font-size: 0.9rem; }
    .result .stats span { color: #ccc; font-weight: bold; }
    .result a { display: inline-block; background: #fff; color: #000; padding: 10px 20px; border-radius: 6px; text-decoration: none; font-size: 0.9rem; font-weight: 600; }
    .preview { max-width: 100%; max-height: 200px; border-radius: 8px; margin-top: 12px; }
    .file-info { color: #ccc; margin-top: 8px; font-size: 0.9rem; }
    .tabs { display: flex; gap: 0; margin-bottom: 0; }
    .tab { flex: 1; padding: 12px; text-align: center; cursor: pointer; background: #1a1a1a; border: 1px solid #2a2a2a; color: #888; transition: all 0.2s; }
    .tab:first-child { border-radius: 12px 0 0 0; }
    .tab:last-child { border-radius: 0 12px 0 0; }
    .tab.active { background: #141414; color: #fff; border-bottom-color: #141414; }
    .tab-card { border-radius: 0 0 12px 12px; border-top: none; }
    .error { color: #ef4444; margin-top: 12px; font-size: 0.9rem; display: none; }
    .error.show { display: block; }
    .loading { display: none; margin-top: 12px; color: #888; }
    .loading.show { display: block; }
    .endpoints { margin-top: 40px; width: 100%; max-width: 600px; }
    .endpoints h3 { color: #888; font-size: 0.85rem; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px; }
    .endpoint { background: #141414; border: 1px solid #2a2a2a; border-radius: 8px; padding: 12px 16px; margin-bottom: 8px; font-family: monospace; font-size: 0.85rem; display: flex; gap: 12px; }
    .method { color: #fff; font-weight: bold; min-width: 50px; }
    .path { color: #ccc; }
  </style>
</head>
<body>
  <h1><span>Compressio</span></h1>
  <p class="subtitle">Upload an image, get a compressed version</p>
  <p style="color: #555; font-size: 0.8rem; margin-top: -32px; margin-bottom: 40px;"><span style="color: #ef4444;">&#10084;</span> Sayed Abdul Karim</p>

  <div class="container">
    <div class="tabs">
      <div class="tab active" onclick="switchTab('compress')">Compress</div>
      <div class="tab" onclick="switchTab('convert')">Convert</div>
    </div>
    <div class="card tab-card">
      <div class="drop-zone" id="dropZone">
        <p>Drop an image here or click to select</p>
        <p class="file-info" id="fileInfo"></p>
        <input type="file" id="fileInput" accept="image/*">
      </div>

      <div id="compressOptions" class="options">
        <div class="option-group">
          <label>Quality (1-100)</label>
          <input type="number" id="quality" value="80" min="1" max="100">
        </div>
        <div class="option-group">
          <label>Width (optional)</label>
          <input type="number" id="width" placeholder="auto">
        </div>
        <div class="option-group">
          <label>Height (optional)</label>
          <input type="number" id="height" placeholder="auto">
        </div>
      </div>

      <div id="convertOptions" class="options" style="display:none;">
        <div class="option-group">
          <label>Target Format</label>
          <select id="format">
            <option value="webp">WebP</option>
            <option value="jpeg">JPEG</option>
            <option value="png">PNG</option>
            <option value="avif">AVIF</option>
          </select>
        </div>
        <div class="option-group">
          <label>Quality (1-100)</label>
          <input type="number" id="convertQuality" value="80" min="1" max="100">
        </div>
      </div>

      <button id="submitBtn" onclick="processImage()" disabled>Select an image first</button>
      <div class="loading" id="loading">Processing...</div>
      <div class="error" id="error"></div>

      <div class="result" id="result">
        <div class="stats">
          <span id="originalSize"></span>
          <span id="arrow">-></span>
          <span id="newSize"></span>
          <span id="savings"></span>
        </div>
        <a id="downloadLink" href="#" download>Download</a>
      </div>
    </div>
  </div>

  <div class="endpoints">
    <h3>API Endpoints</h3>
    <div class="endpoint"><span class="method">GET</span> <span class="path">/api/health</span></div>
    <div class="endpoint"><span class="method">POST</span> <span class="path">/api/compress?quality=80&width=&height=</span></div>
    <div class="endpoint"><span class="method">POST</span> <span class="path">/api/convert?format=webp&quality=80</span></div>
  </div>

  <script>
    let currentTab = 'compress';
    let selectedFile = null;

    const dropZone = document.getElementById('dropZone');
    const fileInput = document.getElementById('fileInput');
    const fileInfo = document.getElementById('fileInfo');
    const submitBtn = document.getElementById('submitBtn');

    dropZone.addEventListener('click', () => fileInput.click());
    dropZone.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.classList.add('dragover'); });
    dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
    dropZone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropZone.classList.remove('dragover');
      if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
    });
    fileInput.addEventListener('change', (e) => { if (e.target.files[0]) handleFile(e.target.files[0]); });

    function handleFile(file) {
      if (!file.type.startsWith('image/')) { showError('Please select an image file'); return; }
      selectedFile = file;
      fileInfo.textContent = file.name + ' (' + formatBytes(file.size) + ')';
      submitBtn.disabled = false;
      submitBtn.textContent = currentTab === 'compress' ? 'Compress Image' : 'Convert Image';
      hideError();
      document.getElementById('result').classList.remove('show');
    }

    function switchTab(tab) {
      currentTab = tab;
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      document.querySelector('.tab:' + (tab === 'compress' ? 'first' : 'last') + '-child').classList.add('active');
      document.getElementById('compressOptions').style.display = tab === 'compress' ? 'flex' : 'none';
      document.getElementById('convertOptions').style.display = tab === 'convert' ? 'flex' : 'none';
      if (selectedFile) submitBtn.textContent = tab === 'compress' ? 'Compress Image' : 'Convert Image';
    }

    async function processImage() {
      if (!selectedFile) return;
      hideError();
      document.getElementById('result').classList.remove('show');
      document.getElementById('loading').classList.add('show');
      submitBtn.disabled = true;

      const formData = new FormData();
      formData.append('image', selectedFile);

      let url;
      if (currentTab === 'compress') {
        const q = document.getElementById('quality').value;
        const w = document.getElementById('width').value;
        const h = document.getElementById('height').value;
        url = '/api/compress?quality=' + q + (w ? '&width=' + w : '') + (h ? '&height=' + h : '');
      } else {
        const f = document.getElementById('format').value;
        const q = document.getElementById('convertQuality').value;
        url = '/api/convert?format=' + f + '&quality=' + q;
      }

      try {
        const res = await fetch(url, { method: 'POST', body: formData });
        if (!res.ok) { const err = await res.json(); throw new Error(err.error || 'Failed'); }

        const blob = await res.blob();
        const originalSize = parseInt(res.headers.get('X-Original-Size'));
        const newSize = parseInt(res.headers.get(currentTab === 'compress' ? 'X-Compressed-Size' : 'X-Converted-Size'));

        document.getElementById('originalSize').textContent = 'Before: ' + formatBytes(originalSize);
        document.getElementById('newSize').textContent = 'After: ' + formatBytes(newSize);
        const pct = ((1 - newSize / originalSize) * 100).toFixed(1);
        document.getElementById('savings').textContent = (pct > 0 ? pct + '% smaller' : Math.abs(pct) + '% larger');

        const downloadLink = document.getElementById('downloadLink');
        downloadLink.href = URL.createObjectURL(blob);
        const ext = currentTab === 'compress' ? selectedFile.name.split('.').pop() : document.getElementById('format').value;
        downloadLink.download = (currentTab === 'compress' ? 'compressed' : 'converted') + '.' + ext;

        document.getElementById('result').classList.add('show');
      } catch (err) {
        showError(err.message);
      } finally {
        document.getElementById('loading').classList.remove('show');
        submitBtn.disabled = false;
      }
    }

    function formatBytes(bytes) {
      if (bytes < 1024) return bytes + ' B';
      if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
      return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    }

    function showError(msg) { const el = document.getElementById('error'); el.textContent = msg; el.classList.add('show'); }
    function hideError() { document.getElementById('error').classList.remove('show'); }
  </script>
</body>
</html>
    `);
  });
}
