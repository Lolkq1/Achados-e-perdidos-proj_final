const btn1 = document.querySelector("#btn")
const btn2 = document.querySelector("#btn_voltar")


btn1.addEventListener('click', async (e) => {
    e.preventDefault()
    let nome = document.querySelector("#nome")
    let email = document.querySelector("#email")
    let tipo = document.querySelector("#tipo")

    let a = await fetch('/api/user/' + document.location.toString().split('/')[5], {
        method: 'PUT',
        body: JSON.stringify({
            nome: nome.value, 
            email: email.value, 
            tipo: tipo.value
        }),
        headers: {
            'content-type': 'application/json'
        }
    })
    let b = await a.text()
    let c = await JSON.parse(b)
    alert(c.msg)
    if (a.ok) {
        document.location.href = '/u/usuarios'
    }
})

btn2.addEventListener('click', (e) => {
    e.preventDefault()
    document.location.href='/u/usuarios'
})
