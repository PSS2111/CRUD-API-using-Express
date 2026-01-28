const express = require('express');
const app = express();
const port = 3000;
app.use(express.json());
let user=[{
    id:1,
    name:"Prabal",
    age:21
},{
    id:2,
    name:"Saini",
    age:22
},{
    id:3,
    name:"Singh",
    age:23
},{
    id:4,
    name:"Jeet",
    age:24
}];
app.get('/', (req, res) => {
  res.json(user);
});

app.post('/add-user', (req, res) => {
    let namee=req.body.name;
    let agee=req.body.age;
    console.log(req.body);
    const newUser = {
        id: user.length + 1,
        name: namee,
        age: agee
    };
    user.push(newUser);
    res.json({ message: 'User added successfully', user: newUser });
});

app.put('/update-user/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const { name, age } = req.body;
    const userToUpdate = user.find(u => u.id === userId);
    if (userToUpdate) {
        userToUpdate.name = name || userToUpdate.name;
        userToUpdate.age = age || userToUpdate.age;
        res.json({ message: 'User updated successfully', user: userToUpdate });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
});

app.delete('/delete-user/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const userIndex = user.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
        const deletedUser = user.splice(userIndex, 1);
        res.json({ message: 'User deleted successfully', user: deletedUser });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});