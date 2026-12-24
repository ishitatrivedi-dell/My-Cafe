import { Router } from 'express'
import {
  getCuisine,
  getCuisines,
  getMenuItem,
  getSubCuisine,
  getSubCuisineItems,
} from './menu.controller.js'

const router = Router()

router.get('/cuisines', getCuisines)
router.get('/cuisines/:slug', getCuisine)
router.get('/sub-cuisines/:slug/items', getSubCuisineItems)
router.get('/sub-cuisines/:slug', getSubCuisine)
router.get('/items/:id', getMenuItem)

export default router
