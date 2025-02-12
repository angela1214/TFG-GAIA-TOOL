class User {
    constructor(username, password, name, lastname, email, role) {
        this.username = username;
        this.password = password;
        this.name = name;
        this.lastname = lastname;
        this.email = email;
        this.role = role;
    }
}

module.exports = User;