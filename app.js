let = nomes ["vitor", "gabriel"];

function buscar ()
{
let nomeBusca = document.querySelector('#input').value ;
for (let i =0; i < nomes.length; i ++) {
    if (nomeBusca ==nomes[i] ) {
        console.log(nomeBusca + "encontrado!");
        document.querySelector("#saida").textContent = 'O nome '+ nomeBusca + 'encontrado na posição '+ i
    }
 }
}
 buscar();



