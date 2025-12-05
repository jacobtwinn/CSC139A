function showHello() {
    const text = document.getElementById("inputText");
    if (text) {
        text.style.fontSize = "24pt";
        console.log('Font size changed to 24pt.');
    } else {
        console.warn('Textarea with id "inputText" not found.');
    }
}
function applyFanciness() {
    alert('Style changed');
    const ta = document.getElementById('inputText');
    const fancy = document.getElementById('fancyShmancy');
    if (!ta) {
        console.warn('Textarea with id "inputText" not found.');
        return;
    }
    if (fancy && fancy.checked) {
        // FancyShmancy: bold, blue, underlined
        ta.style.fontWeight = 'bold';
        ta.style.color = 'blue';
        ta.style.textDecoration = 'underline';
        console.log('Applied FancyShmancy styles.');
    } else {
        // BoringBetty: remove styles (reset to defaults)
        ta.style.fontWeight = 'normal';
        ta.style.color = '';
        ta.style.textDecoration = '';
        console.log('Reverted to BoringBetty styles.');
    }
}
function doMoo() {
    const ta = document.getElementById('inputText');
    if (!ta) {
        console.warn('Textarea with id "inputText" not found.');
        return;
    }

    // Uppercase whole text
    let text = ta.value.toUpperCase();

    // split into sentences by '.' then process each sentence
    const sentences = text.split('.');
    const processed = sentences.map(s => {
        const trimmed = s.trim();
        if (trimmed.length === 0) return ''; // keep empty segments
        // split into words, append "-Moo" to last word
        const words = trimmed.split(/\s+/);
        words[words.length - 1] = words[words.length - 1] + '-Moo';
        return words.join(' ');
    });

    // keeps a space after periods
    ta.value = processed.join('. ');
}