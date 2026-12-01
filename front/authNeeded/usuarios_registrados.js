const pesquisabtn = document.querySelector("#btn_procurar")

pesquisabtn.addEventListener('click', async (e) => {
    e.preventDefault()
    let tipo = document.querySelector("#tipo")
    let nome = document.querySelector("#nome")
    window.location.href=`/u/usuarios?pag=1&tipo=${tipo.value}&nome=${nome.value}`
})