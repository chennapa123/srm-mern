let users = [];
let userId = 1;

class UserModel {
  static create(userData) {
    const newUser = {
      id: userId++,
      name: userData.name,
      email: userData.email,
      password: userData.password,
      phone: userData.phone,
      address: userData.address,
      createdAt: new Date()
    };
    users.push(newUser);
    return newUser;
  }

  static getAll() {
    return users;
  }

  static getById(id) {
    return users.find(user => user.id === parseInt(id));
  }

  static getByEmail(email) {
    return users.find(user => user.email === email);
  }

  static update(id, updateData) {
    const user = users.find(user => user.id === parseInt(id));
    if (!user) return null;

    Object.assign(user, updateData, { updatedAt: new Date() });
    return user;
  }

  static delete(id) {
    const index = users.findIndex(user => user.id === parseInt(id));
    if (index === -1) return null;

    const deletedUser = users.splice(index, 1);
    return deletedUser[0];
  }
}

module.exports = UserModel;
