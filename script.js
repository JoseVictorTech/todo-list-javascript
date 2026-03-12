function verificar (){ 
    let txt = document.getElementById ('texto')
    let resp = (txt.value)
     if ( resp=="") {
        alert ('verifique de novo os dados!!!!')
        return
     } 
     let lista = document.getElementById ('lista')
     let item = document.createElement ('li')
     item.textContent= resp + " "
     let botao = document.createElement ('button')
     botao.textContent ='[excluir]'
     botao.onclick=function() {
        lista.removeChild (item)
     }
     item.appendChild (botao)
     lista.appendChild (item)
     txt.value =""
}