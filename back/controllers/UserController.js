const bcrypt = require('bcrypt')
const model = require('../models/UserModel')
const jwt = require('jsonwebtoken')
async function login(req, res) {
    let {email, senha} = req.body
    try {
        let user = await model.getUserByEmail(email)
        let verification = await bcrypt.compare(senha, user.senha)
        if (!verification) {
            return res.status(401).json({msg: "Senha incorreta inserida."})
        }
        let signed = jwt.sign({
            tipo: user.tipo 
        }, process.env.privatekey, {
            expiresIn: '48h',
            subject: String(user.id)
        })
        res.cookie('sessionToken', signed, {
            httpOnly: true,
            sameSite: 'strict',
            path: '/',
            maxAge: 1000*60*60*48
        })
        return res.json({msg: 'Usuário logado!', tipo: user.tipo})
    } catch(err) {
        console.log(err.cause, err.message)
        return res.status(err.cause).json({msg: err.message})
    }
}

async function miniDynamicUser(req, res) {
    try {
        return res.render('authNeeded/inicial.ejs', {
            usuario: res.locals.user.email,
            tipo: res.locals.user.tipo
        })
    } catch(err) {
        return res.status(500).json({err})
    }
}

async function signup(req, res) {
    let {nome, email, senha, tipo} = req.body 
    try {
        let userid = await model.insertUser(nome, email, senha, tipo)
        let signed = jwt.sign({
            tipo: tipo 
        }, process.env.privatekey, {
            expiresIn: '48h',
            subject: String(userid)
        })
        res.cookie('sessionToken', signed, {
            httpOnly: true,
            sameSite: 'strict',
            path: '/',
            maxAge: 1000*60*60*48
        })
        res.status(201).json({msg: 'usuário criado com sucesso!', tipo: tipo})
    } catch(err) {
        return res.status(err.cause).json({msg: err.message})
    }
}

async function dynamicUsers(req, res) {
    try {
        if (res.locals.user.tipo !== 'administrador') {
            return res.redirect('/u/inicial')
        }
        if (!req.query.pag) {
            return res.redirect('/u/usuarios?pag=1')
        }
        let pag = parseInt(req.query.pag)
        let users = await model.getUsersDynamic(pag, 'DESC', 7, req.query.tipo, req.query.nome)
        
        return res.render('authNeeded/usuarios_registrados.ejs', {
            usuario: res.locals.user.email,
            pag: pag,
            usuarios: users,
            tipo: req.query.tipo,
            nome: req.query.nome
        })
    } catch(err) {
        console.log(err)
        return res.status(err.cause).json({msg: err.message})
    }
}

async function dynamicUsersEdicao(req, res) {
    try {
        if (res.locals.user.tipo !== 'administrador') {
            return res.redirect('/u/inicial')
        }
        if (!req.params.id) {
            return res.redirect('/u/usuarios')
        }
        let user = await model.getUserById(req.params.id)
        return res.render('authNeeded/usuario_edit.ejs', {
            usuario: res.locals.user.email,
            user: user
        })
    } catch(err) {
        return res.status(err.cause).json({msg: err.message})
    }
}


async function logout(req, res) {
    res.clearCookie("sessionToken")
    return res.json({msg: "Logout concluido!"})
}

async function deleteUser(req, res) {
    try {
        if (!req.params.id) {
            return res.status(422).json({msg: "id nao informado"})
        }
        if (res.locals.user.tipo !== 'administrador') {
            return res.status(403).json({msg: 'vc nao tem permissão para isso.'})
        }
        let id = parseInt(req.params.id)
        await model.apagarUser(id)
        return res.json({msg: 'usuário deletado!'})
    } catch(err) {
        console.log(err)
        return res.status(err.cause).json({msg: err.message})
    }
}

async function putUser(req, res) {
    try {
        if (!req.params.id) {
            return res.status(422).json({msg: "id nao informado"})
        }
        if (res.locals.user.tipo !== 'administrador') {
            return res.status(403).json({msg: 'vc nao tem permissao para isso.'})
        }
        let id = parseInt(req.params.id)
        let {nome, email, tipo} = req.body
        if (!email) {
            return res.status(422).json({msg: 'é obrigatório ter um email.'})
        }
        if (!nome) {
            return res.status(422).json({msg: 'é obrigatório ter um nome.'})
        }
        await model.updateUser(id, nome, email, tipo)
        return res.json({msg: 'usuário atualizado.'})
    } catch(err) {
        return res.status(err.cause).json({msg: err.message})
    }
}

module.exports = {
    signup, login, logout, dynamicUsers, dynamicUsersEdicao, deleteUser, putUser, miniDynamicUser
}