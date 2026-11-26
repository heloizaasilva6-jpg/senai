async function loadData(cepUsuario) {
    const RESPONDE = await fetch(`https://viacep.com.br/ws/${cepUsuario}/json/`);
    if(!RESPONDE.ok){
      return false;
    }
    return RESPONDE.json();
}
console.log(await loadData(cep));

// COMO MOSTRAR AS INFORMAÇÕES NO JAVASCRIPT
 let cep = Number(prompt("Digite o seu cep:"));

 let dados = await loadData(cep)

let boby = document.querySelector("body");

boby.innerHTML =
 `
<h1>dados da pesquisa</h1>
<ul>
    <ul>
    <li>${dados.cep}</li>
    <li>${dados.lagradouro}</li>
    <li>${dados.bairro}</li>
    <li>${dados.localidade}</li>
    <li>${dados.uf}</li>
    <li>${dados.estado}</li>
    <li>${dados.regiao}</li>
    <li>${dados.ddd}</li>
</ul>
`