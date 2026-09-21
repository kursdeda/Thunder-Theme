fetch('data/table.html')
    .then(res => res.text())
    .then(html => {
        document.getElementById('table').innerHTML = html;
    })
    .catch(err => console.error(err));