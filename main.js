const resposta = `https://api.disneyapi.dev/character/10`;
async function chamar() {
    const resp = await fetch(resposta);
    const obj = await resp.json();
    const person = obj.data;
    document.getElementById(
        "personagem"
    ).innerHTML = `<img src="${person.imageUrl}">`;
    document.getElementById(
        "nome"
    ).innerHTML = `Nome do personagem: ${person.name}`;
}
chamar()