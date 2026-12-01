const express = require('express')
const router = express.Router()
const {cadastrarSolicitacao, alterarSolicitacao, getSolicitacao, dynamicSolicitacoes, removerSolicitacao, finalizarEntrega} = require('../controllers/SolicitacaoController')

router.get('/:id', getSolicitacao)
router.post('/', cadastrarSolicitacao)
router.put('/:id', alterarSolicitacao)
router.delete('/:id', removerSolicitacao)
router.post('/finalizacao_entrega/:id', finalizarEntrega)
module.exports = router 