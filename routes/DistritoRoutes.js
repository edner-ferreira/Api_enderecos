import { Router } from 'express'
import * as Controller from '../controller/DistritoController.js'

const router = Router()

router.get('/estados', Controller.findAll)
router.get('/estados/:uf/cidades', Controller.findAllByEstado)
router.get('/cidades/:nome', Controller.findCidadeByNome)

export default router
