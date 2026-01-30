const form = document.getElementById("formCarro")
const listaCarros = document.getElementById("listaCarros")

//Cadastrar Carros
form.addEventListener('submit',async function(e){
    e.preventDefault()

    const carro = {
        marca: document.getElementById("marca").value,
        modelo: document.getElementById("modelo").value,
        ano: document.getElementById("ano").value,
        preco: document.getElementById("preco").value
    }

    try {
        const response = await fetch('http://localhost:3000/carros',{
        method:'POST',
        headers: {'content-Type': 'application/json'},
        body:JSON.stringify(carro)

    })

    if (response.ok) {
        Swal.fire({
            icon:'sucess',
            title: 'Carro Cadastrado',
            text: 'O carro foi salvo com sucesso',
            confirmButtonText: 'Ok'
        })
    } 
    } catch (error) {
        console.log(error)
    }


})

function listarCarros() {
    fetch('http://localhost:3000/inicio')
    .then(res => res.json())
    .then(carros => {
        listaCarros.innerHTML = '';

        carros.forEach(carro =>{
            const div = document.createElement('div')
            div.classList.add('carro')

            div.innerHTML = `
            <h3>${carro.marca}</h3>
            <span>Modelo: ${carro.modelo}</span>
            <span>Ano: ${carro.ano}</span>
            <span>Preço: ${carro.preco}</span>`

            listaCarros.appendChild(div)
        })

    })
}

listarCarros()