import * as DistritoService from '../service/DistritoService.js'

export async function findAll(req, res) {
  try {
    const distritos = await DistritoService.getAllDistritos()
    res.json(distritos)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Falha ao buscar distritos' })
  }
}

export async function findAllByEstado(req, res) {
    try {
      const { uf } = req.params
      const distritos = await DistritoService.getAllEstadoByUF(uf)
        
      if (!distritos.length) {
        return res.status(404).json({ mensagem: 'Nenhuma cidade encontrada para esta UF.' })
      }
  
      const cidades = [
        ...new Map(
          distritos.map((d) => [d.municipio.id, { id: d.municipio.id, nome: d.municipio.nome }])
        ).values(),
      ]
  
      res.json({
        uf: uf.toUpperCase(),
        total: cidades.length,
        cidades,
      })
    } catch (error) {
      console.error('Erro ao buscar cidades por UF:', error)
      res.status(500).json({ erro: 'Erro ao buscar cidades por UF.' })
    }
}

export async function findCidadeByNome(req, res) {
  try {
    const { nome } = req.params
    const cidade = await DistritoService.getCidadeByNome(nome)

    if (!cidade) {
      return res.status(404).json({ mensagem: 'Cidade não encontrada.' })
    }

    res.json(cidade)
  } catch (error) {
    console.error('Erro ao buscar cidade:', error)
    res.status(500).json({ erro: 'Erro ao buscar cidade.' })
  }
}