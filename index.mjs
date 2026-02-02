import express from 'express'
import cors from 'cors'
import movies from './movies.json' with { type: 'json' }
import crypto from 'node:crypto'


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



//Crear metodo POST para añadir peliculas
app.post('/movies', (req, res) => {
    console.log(req.body)
    const {
        title, year, director, duration, poster, genre, rate
    } = req.body
    const newMovie = {
        id: crypto.randomUUID(),
        title,
        year,
        director,
        duration,
        poster,
        genre,
        rate
    }
    movies.push(newMovie)
    res.send("Movie added successfully")
    res.status(201).json(newMovie)
})

const PORT = 1234
app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`)
})