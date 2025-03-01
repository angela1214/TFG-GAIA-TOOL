class Organization {
    constructor(name, description, country, sector, rangeEmployees, website, goals) {
        this.name = name;
        this.description = description;
        this.country = country;
        this.sector = sector;
        this.rangeEmployees = rangeEmployees;
        this.website = website;
        this.goals = goals.join(";");
    }
}

module.exports = Organization;