const pokemonName = document.querySelector('.poke_nome');
const pokemonId = document.querySelector('.poke_id');
const pokemonImage = document.querySelector('.poke_img')

const form = document.querySelector('.form')
const input = document.querySelector('.ipt_busca')

const ant = document.querySelector('.btn_ant')
const prox = document.querySelector('.btn_next')

let searchPokemon = 1;  

const fetchPokemon = async (pokemon) => {
    const respostaApi = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`); 
    
    if(respostaApi.status == 200){ 
    const data = await respostaApi.json();
    return data;
}
}

const renderPokemon = async (pokemon) => {
    pokemonName.innerHTML = 'Procurando';
    pokemonImage.classList.add('pokebola_procura')
    pokemonImage.src = './images/gifPoket.gif';    
    pokemonId.innerHTML = '';

    const data = await fetchPokemon(pokemon);
    pokemonImage.src = ''
    pokemonImage.classList.remove('pokebola_procura')

    if(data){
    pokemonName.innerHTML = data.name;
    pokemonId.innerHTML = data.id;
    pokemonImage.src = data['sprites']['versions']['generation-v']
    ['black-white']['animated']['front_default'];
    input.value = '';
    searchPokemon = data.id;
    }else{
    pokemonName.innerHTML = 'Não encontrado';
    pokemonImage.src = './images/quem.png'
    pokemonId.innerHTML = '';
    data.id = 0;

    }
}

form.addEventListener('submit', (event) => {
    event.preventDefault();
    renderPokemon(input.value.toLowerCase());
});

ant.addEventListener('click', () => {
    if(searchPokemon > 1){
        searchPokemon -= 1;
        renderPokemon(searchPokemon)

    }
});

prox.addEventListener('click', () => {
    searchPokemon += 1;
    renderPokemon(searchPokemon)
});

renderPokemon(searchPokemon)
