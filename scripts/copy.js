async function copyText(text) {
    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
        } else {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
        }
        return true;
    } catch (err) {
        console.error('copy failed:', err);
        return false;
    }
}

document.getElementById('table').addEventListener('click', async (e) => {
    if (e.target.tagName === 'TD') {
        const ok = await copyText(e.target.textContent);
        const content = e.target.textContent
        if (ok) {
            e.target.textContent = "Copied!"
            setTimeout(() => {
                e.target.textContent = content
            }, 500)
        }
    }
});