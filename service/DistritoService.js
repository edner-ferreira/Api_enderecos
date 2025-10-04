import Distrito from '../models/Distrito.js'

export async function getAllDistritos() {
  return await Distrito.find()
}
  
export async function getAllEstadoByUF(uf) {
  const ufUpper = uf.toUpperCase()

  let distritos = await Distrito.find(
    { 'municipio.microrregiao.mesorregiao.UF.sigla': ufUpper },
    { 'municipio.id': 1, 'municipio.nome': 1, _id: 0 } 
  )

  if (!distritos.length) {
    distritos = await Distrito.find(
      { 'municipio.UF.sigla': ufUpper },
      { 'municipio.id': 1, 'municipio.nome': 1, _id: 0 }
    )
  }

  return distritos
}

export async function getCidadeByNome(nome) {
  return await Distrito.findOne({ 'municipio.nome': { $regex: `^${nome}$`, $options: 'i' } })
}
