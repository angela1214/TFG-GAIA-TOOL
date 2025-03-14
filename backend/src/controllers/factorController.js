const factorRepository = require('../repositories/factorRepository');

async function get_all_factors(req, res) {
    try {
        var factors = await factorRepository.getAll();
        return res.status(200).json({ title: 'All Factors', factors: factors });
    } catch (error) {
        console.log("\x1b[31m%s\x1b[0m", error)
        return res.status(500).json({ message: 'Error in the server' });
    }
}


async function create_factor(req, res) {

    
}

async function get_factor(req, res) {
    

}

async function update_factor(req, res) {


}

async function delete_factor(req, res) {
    
    
}

async function delete_all_factors(req, res) {


}

module.exports = {
    get_all_factors,
    create_factor,
    get_factor,
    delete_factor,
    update_factor,
    delete_all_factors,
};
