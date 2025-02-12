class Indicator {
    constructor(name, dimension, formula, goal, measure, frequency, level) {
        this.name = name;
        this.dimension = dimension;
        this.formula = formula;
        this.goal = goal;
        this.measure = measure;
        this.frequency = frequency;
        this.level = level;
    }
}

module.exports = Indicator;