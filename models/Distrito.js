import mongoose from 'mongoose'

const distritoSchema = new mongoose.Schema({
  id: {
    type: Number,
    required: true,
    unique: true
  },
  nome: {
    type: String,
    required: true
  },
  municipio: {
    id: Number,
    nome: String,
    microrregiao: Object
  }
})

const Distrito = mongoose.model('Distrito', distritoSchema)
export default Distrito
