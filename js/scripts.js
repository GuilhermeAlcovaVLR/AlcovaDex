const pokemonName = document.querySelector('.poke_nome');
const pokemonId = document.querySelector('.poke_id');
const pokemonImage = document.querySelector('.poke_img')

let nameType = ''
let nameType2 = ''

const pokemonType = document.querySelector('.poke_type')
const pokemonType2 = document.querySelector('.poke_type2')


const form = document.querySelector('.form')
const input = document.querySelector('.ipt_busca')

const ant = document.querySelector('.btn_ant')
const prox = document.querySelector('.btn_next')

let searchPokemon = 1;

const fetchPokemon = async (pokemon) => {
    const respostaApi = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`);

    if (respostaApi.status == 200) {
        const data = await respostaApi.json();
        return data;
    }
}

const fetchTipo = async (tipo) => {
    const respostaApi = await fetch(`https://pokeapi.co/api/v2/type/${tipo}`);

    if (respostaApi.status == 200) {
        const dados = await respostaApi.json();

        return dados;
    }
}

const renderTipo = async (tipo, tipo2) => {

    const dados = await fetchTipo(tipo);

    if (dados) {
        console.log(dados)

        pokemonType.src = dados['sprites']['generation-v']
        ['black-white']['name_icon'];

        if (tipo2) {
    const dados = await fetchTipo(tipo2);

            pokemonType2.style.display = 'block';
            pokemonType2.src = dados['sprites']['generation-v']
            ['black-white']['name_icon'];
        }else{
        pokemonType2.style.display = 'none';

        }
    } else {
        pokemonType.src = '';
        pokemonType2.src = '';

    }
}

const renderPokemon = async (pokemon) => {
    pokemonName.innerHTML = 'Procurando';
    pokemonImage.classList.add('pokebola_procura')
    pokemonImage.src = './images/gifPoket.gif';
    pokemonId.innerHTML = '';
    pokemonType.style.display = 'none';
    pokemonType2.style.display = 'none';


    const data = await fetchPokemon(pokemon);
    pokemonImage.src = ''
    pokemonImage.classList.remove('pokebola_procura')
    pokemonType.style.display = 'block';


    if (data) {
        pokemonName.innerHTML = data.name;
        pokemonId.innerHTML = data.id;
        pokemonImage.src = data['sprites']['versions']['generation-v']
        ['black-white']['animated']['front_default'];
        console.log(data)


        input.value = '';
        searchPokemon = data.id;
        console.log(data.types)
        if (data['types'].length == 1) {
            nameType = data['types'][0]['type']['name']
            renderTipo(nameType)
        } else {
            nameType = data['types'][0]['type']['name'];
            nameType2 = data['types'][1]['type']['name'];
            renderTipo(nameType, nameType2)
        }


    } else {
        pokemonName.innerHTML = 'Não encontrado';
        pokemonImage.src = './images/quem.png'
        pokemonId.innerHTML = '';
        pokemonType.style.display = 'none';
        pokemonType2.style.display = 'none';
    }
}



form.addEventListener('submit', (event) => {
    event.preventDefault();
    renderPokemon(input.value.toLowerCase());
});

ant.addEventListener('click', () => {
    if (searchPokemon > 1) {
        searchPokemon -= 1;
        renderPokemon(searchPokemon)

    }
});

prox.addEventListener('click', () => {
    searchPokemon += 1;
    renderPokemon(searchPokemon)
});

renderPokemon(searchPokemon)
