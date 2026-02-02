import express from 'express'
import cors from 'cors'
import movies from './movies.json' with { type: 'json' }


const app = express()
app.use(express.json())
app.use(cors())


// CREAMOS ENDPOINTS
// Poner siempre primero las mas especificas

// Listado todas peliculas
app.get('/movies', (req, res) => {
    const { genre } = req.query
    if (genre) {
        const filteredMovies = movies.filter(movie => movie.genre.some(g => g.toLowerCase() === genre.toLowerCase()))
        return res.json(filteredMovies)
    }
    res.json(movies)
})

// Listado del id de las pelis
app.get('/movies/:id', (req, res) => {
    const { id } = req.params // Opcion 1
    //const id2 = req.params.id // Opcion 2
    const movie = movies.find(movie => movie.id === id)
    if (movie) {
        res.json(movie)
    } else {
        res.status(404).json({ error: 'Movie not found' })
    }

})



const PORT = 1234
app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`)
})