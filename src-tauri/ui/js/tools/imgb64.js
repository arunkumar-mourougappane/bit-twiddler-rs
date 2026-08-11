$(document).ready(function() {
  const $fileInput = $('#imgb64-file-input');
  const $fileName = $('#imgb64-file-name');
  const $preview = $('#imgb64-preview');
  const $previewPlaceholder = $('#imgb64-preview-placeholder');
  const $meta = $('#imgb64-meta');
  const $metaMime = $('#imgb64-meta-mime');
  const $metaSize = $('#imgb64-meta-size');
  const $metaB64Len = $('#imgb64-meta-b64len');
  const $output = $('#imgb64-output');

  const fmtBytes = (n) => {
    if (n < 1024) return n + ' B';
    if (n < 1024 * 1024) return (n / 1024).toFixed(1) + ' KB';
    return (n / (1024 * 1024)).toFixed(2) + ' MB';
  };

  const showPreview = (dataUrl) => {
    $preview.attr('src', dataUrl).removeClass('hidden');
    $previewPlaceholder.addClass('hidden');
  };

  const clearPreview = () => {
    $preview.addClass('hidden').removeAttr('src');
    $previewPlaceholder.removeClass('hidden');
    $meta.addClass('hidden');
  };

  const loadFromPath = async (filePath) => {
    try {
      const result = await window.tauriApi.imageToBase64(filePath);
      $output.val(result.data_url);
      showPreview(result.data_url);
      $metaMime.text(result.mime);
      $metaSize.text(fmtBytes(result.original_bytes));
      $metaB64Len.text(fmtBytes(result.base64_len));
      $meta.removeClass('hidden');
    } catch (e) {
      console.error('Image to Base64 error', e);
      clearPreview();
      $output.val('Error: ' + e);
    }
  };

  // Intercept the file input click — open Tauri native file dialog instead
  $fileInput.on('click', async function(e) {
    e.preventDefault();
    try {
      const filePath = await window.tauriApi.openFileDialog();
      if (filePath) {
        const fileName = filePath.split('/').pop() || filePath.split('\\').pop() || filePath;
        $fileName.text(fileName);
        loadFromPath(filePath);
      }
    } catch (err) {
      console.error('File dialog error', err);
    }
  });

  // Reverse operation: paste a data: URL back in to preview it (no round trip through Rust needed)
  $output.on('input', function() {
    const val = $(this).val().trim();
    if (val.startsWith('data:') && val.includes(';base64,')) {
      const mimeMatch = val.match(/^data:([^;]+);base64,/);
      const mime = mimeMatch ? mimeMatch[1] : 'unknown';
      const b64 = val.slice(val.indexOf(';base64,') + 8);
      showPreview(val);
      $metaMime.text(mime);
      $metaSize.text('—');
      $metaB64Len.text(fmtBytes(b64.length));
      $meta.removeClass('hidden');
      $fileName.text('');
    } else if (!val) {
      clearPreview();
      $fileName.text('');
    }
  });

  $('#imgb64-clear-btn').on('click', () => {
    $output.val('');
    $fileName.text('');
    clearPreview();
  });

  $('#imgb64-copy-btn').on('click', function() {
    const text = $output.val();
    if (text) window.copyToClipboard(text, $(this));
  });
});
