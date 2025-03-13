class Audit {
    constructor(name, description, auditor, manager, init_date, end_date, frequency, state, organization) {
        this.name = name;
        this.description = description;
        this.auditor = auditor;
        this.manager = manager;
        this.init_date = init_date;
        this.end_date = end_date;
        this.frequency = frequency;
        this.state = state;
        this.organization = organization;
    }
}

module.exports = Audit;