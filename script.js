const canvas = new fabric.Canvas('canvas');

document.getElementById('uploadBtn').addEventListener('click', function() {
    document.getElementById('imageUpload').click();
});

// Upload image
document.getElementById('imageUpload').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(f) {
            const data = f.target.result;
            fabric.Image.fromURL(data, function(img) {
                img.scaleToWidth(400);
                canvas.add(img);
                canvas.centerObject(img);
            });
        };
        reader.readAsDataURL(file);
    }
});

// Add text
document.getElementById('addText').addEventListener('click', function() {
    const text = new fabric.IText('Edit me', {
        left: 100,
        top: 100,
        fontSize: 20,
        fill: '#000'
    });
    canvas.add(text);
});

// Apply grayscale filter
document.getElementById('grayscale').addEventListener('click', function() {
    const obj = canvas.getActiveObject();
    if (obj && obj.type === 'image') {
        obj.filters.push(new fabric.Image.filters.Grayscale());
        obj.applyFilters();
        canvas.renderAll();
    }
});

// Apply sepia filter
document.getElementById('sepia').addEventListener('click', function() {
    const obj = canvas.getActiveObject();
    if (obj && obj.type === 'image') {
        obj.filters.push(new fabric.Image.filters.Sepia());
        obj.applyFilters();
        canvas.renderAll();
    }
});

// Save image
document.getElementById('saveImage').addEventListener('click', function() {
    const dataURL = canvas.toDataURL({
        format: 'png',
        quality: 1
    });
    const link = document.createElement('a');
    link.href = dataURL;
    link.download = 'edited-image.png';
    link.click();
});
