const ids = [
    "bw",
    "social",
    "percent",
    "depth"
];

chrome.storage.local.get(ids, result => {
    ids.forEach(id => {
        document.getElementById(id).checked =
            !!result[id];
    });
});

ids.forEach(id => {
    document
        .getElementById(id)
        .addEventListener("change", event => {
            chrome.storage.local.set({
                [id]: event.target.checked
            });
        });
});