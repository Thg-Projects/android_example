document.addEventListener('DOMContentLoaded', () => {
    const imageUpload = document.getElementById('imageUpload');
    const currentWidthInput = document.getElementById('currentWidth');
    const currentHeightInput = document.getElementById('currentHeight');
    const newWidthInput = document.getElementById('newWidth');
    const newHeightInput = document.getElementById('newHeight');
    const resultDiv = document.getElementById('result');

    // Handle image upload
    imageUpload.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = new Image();
                img.onload = () => {
                    currentWidthInput.value = img.naturalWidth;
                    currentHeightInput.value = img.naturalHeight;
                    // Clear previous results and new dimension inputs
                    resetNewDimensions();
                };
                img.src = e.target.result;
            };
            reader.readAsDataURL(file);
        }
    });

    // Add event listeners for calculation
    newWidthInput.addEventListener('input', () => calculateNewHeight());
    newHeightInput.addEventListener('input', () => calculateNewWidth());
    // Recalculate if original dimensions are changed
    currentWidthInput.addEventListener('input', () => calculateNewHeight() || calculateNewWidth());
    currentHeightInput.addEventListener('input', () => calculateNewHeight() || calculateNewWidth());


    function calculateNewHeight() {
        const currentWidth = parseFloat(currentWidthInput.value);
        const currentHeight = parseFloat(currentHeightInput.value);
        const newWidth = parseFloat(newWidthInput.value);

        if (currentWidth && currentHeight && newWidth) {
            const aspectRatio = currentHeight / currentWidth;
            const newHeight = Math.round(newWidth * aspectRatio);
            newHeightInput.value = newHeight;
            displayResult(`Nova Altura Proporcional: ${newHeight}px`);
        } else if (newWidthInput.value === '') {
             newHeightInput.value = ''; // Clear the other input if this one is cleared
             resetResult();
        }
    }

    function calculateNewWidth() {
        const currentWidth = parseFloat(currentWidthInput.value);
        const currentHeight = parseFloat(currentHeightInput.value);
        const newHeight = parseFloat(newHeightInput.value);

        if (currentWidth && currentHeight && newHeight) {
            const aspectRatio = currentWidth / currentHeight;
            const newWidth = Math.round(newHeight * aspectRatio);
            newWidthInput.value = newWidth;
            displayResult(`Nova Largura Proporcional: ${newWidth}px`);
        } else if (newHeightInput.value === '') {
            newWidthInput.value = ''; // Clear the other input if this one is cleared
            resetResult();
        }
    }

    // Lock the other new dimension input when typing in one
    newWidthInput.addEventListener('focus', () => newHeightInput.value = '');
    newHeightInput.addEventListener('focus', () => newWidthInput.value = '');


    function displayResult(message) {
        resultDiv.innerHTML = `<h2>Resultado</h2><p>${message}</p>`;
    }

    function resetResult() {
        resultDiv.innerHTML = '<h2>Resultado</h2><p>A nova dimensão proporcional aparecerá aqui.</p>';
    }

    function resetNewDimensions() {
        newWidthInput.value = '';
        newHeightInput.value = '';
        resetResult();
    }
});
