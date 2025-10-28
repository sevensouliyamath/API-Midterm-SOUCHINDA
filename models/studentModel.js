const dataStudents = [
    { name: "sith", age: 20, class: "web" },
    { name: "Maly", age: 22, class: "App" },
    { name: "Phet", age: 19, class: "Biz" },
    { name: "Dao", age: 21, class: "Eng" },
];

const studentModel = {
    getAllStudents: () => dataStudents,
};

module.exports = studentModel;



