const db = require('../db/connect')

class Country{
    constructor({country_id, name, capital, population, languages, fun_fact, map_image_url}){
        this.country_id = country_id
        this.name = name
        this.capital = capital
        this.population = population
        this.languages = languages
        this.fun_fact = fun_fact
        this.map_image_url = map_image_url
    }

    static async getAll(){
        const response = await db.query('SELECT name FROM country')
        if(response.rows.length  === 0){
            throw Error('No countries available')
        }
        return response.rows.map((country) => new Country(country))
    }

    static async getOneByCountryName(countryName){
        const response = await db.query("SELECT * FROM country WHERE LOWER(name) = LOWER($1)", [countryName])
        if(response.rows.length != 1){
            throw Error('Unable to locate country')
        }
        return new Country(response.rows[0])
    }

    static async createCountry(data){
        const {name, capital, population, languages} = data
        const existingCountry = await db.query("SELECT name FROM country WHERE LOWER(name) = LOWER($1)", [name])
        if(existingCountry.rows.length === 0){
            let response = await db.query("INSERT INTO country(name, capital, population, languages) VALUES ($1, $2, $3, $4) RETURNING *;", [name, capital, population, languages])
            return new Country(response.rows[0])
        }else{
            throw Error("A country with this name already exists")
        }
    }

    async destroy(data){
        let response = db.query("DELETE FROM country WHERE name = $1;", [this.name])
        return new Country(response.rows[0])
    }

    async update(data){
        const {name, capital, population, languages} = data
        const existingCountry = await db.query("SELECT name FROM country WHERE LOWER(name) = LOWER($1);", [this.name])

        if(existingCountry.rows.length != 1){
            throw Error('Unable to locate country')
        }
        let response = await db.query("UPDATE country SET name = $1, capital = $2, population = $3, languages = $4 WHERE LOWER(name) = LOWER($5) RETURNING *;", [name,capital,population,languages,this.name])
        console.log('hits response',response.rows)
        return new Country(response.rows[0])
    }
}


module.exports = Country