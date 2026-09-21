fetch('data/ports.list')
    .then(res => res.text())
    .then(ports => {
        document.getElementById('ports').innerHTML = `<ul class="ports-container">${linkPorts(ports)}</ul>`
    })
    .catch(err => console.error(err));

function linkPorts(input) {
    let out = "";
    const lines = input.split('\n')
    lines.forEach(line => {

        const words = line.split(' ')
        out += buildPort(words[0], words[1], words.slice(2))

    });

    return out
}

function buildPort(name, link, tags) {
    let list = []
    tags.forEach(tag => {
        list.push(`<li>${tag}</li>`)
    })

    return `<li>
                <a href="${link}"></a>
                <p>${name}</p>
                <ul class="tags">${list.join(" ")}</ul>
            </li>`
}