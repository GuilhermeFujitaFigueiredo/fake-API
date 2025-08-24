//Conectar com a API utilizando o fetch
fetch('dados.json').then(resposta => resposta.json()).then(corpo => {
    console.log(corpo)

    //FRONT END
    document.getElementById('imagem').innerHTML = corpo.image
    document.getElementById('nome').innerHTML = corpo.name
    document.getElementById('disco').innerHTML = corpo.album
    document.getElementById('estilo').innerHTML = corpo.style
    document.getElementById('preco').innerHTML = corpo.price

    //FRONT END
    document.getElementById('imagem2').innerHTML = corpo.image2
    document.getElementById('nome2').innerHTML = corpo.name2
    document.getElementById('disco2').innerHTML = corpo.album2
    document.getElementById('estilo2').innerHTML = corpo.style2
    document.getElementById('preco2').innerHTML = corpo.price2

    //FRONT END
    document.getElementById('imagem3').innerHTML = corpo.image3
    document.getElementById('nome3').innerHTML = corpo.name3
    document.getElementById('disco3').innerHTML = corpo.album3
    document.getElementById('estilo3').innerHTML = corpo.style3
    document.getElementById('preco3').innerHTML = corpo.price3
})

function comprar() {
    alert("item adicionado ao carrinho com sucesso")
}