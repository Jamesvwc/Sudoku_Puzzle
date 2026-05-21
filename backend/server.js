const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '../frontend')));

const easyBoard = [
    "--74916-5",
    "2---6-3-9",
    "-----7-1-",
    "-586----4",
    "--3----9-",
    "--62--187",
    "9-4-7---2",
    "67-83----",
    "81--45---",
];

const easySolution = [
    "387491625",
    "241568379",
    "569327418",
    "758619234",
    "123784596",
    "496253187",
    "934176852",
    "675832941",
    "812945763",
];

const mediumBoard = [
    "6-8-1-547",
    "-5-4-----",
    "1----7--8",
    "----7-93-",
    "----3---1",
    "-97-4----",
    "87-3-----",
    "-42-8637-",
    "91-7-24--",
];

const mediumSolution = [
    "628913547",
    "759468123",
    "134527698",
    "261875934",
    "485239761",
    "397641852",
    "876394215",
    "542186379",
    "913752486",
];

const hardBoard = [
    "---73-54-",
    "8--------",
    "--3------",
    "-85------",
    "--4-652--",
    "---8471-3",
    "---------",
    "638--4-1-",
    "4-16-9---",
];

const hardSolution = [
    "296738541",
    "847516932",
    "513492876",
    "185923467",
    "374165298",
    "962847153",
    "759381624",
    "638254719",
    "421679385",
];

app.post('/set-difficulty', (req, res) => {
    const { difficulty } = req.body;
    currentDifficulty = difficulty;
    res.sendStatus(200);
});

app.get('/get-difficulty', (req, res) => {
    res.json({ difficulty: currentDifficulty });
});

app.get('/initialize', (req, res) => {
    const digits = [];
    for (let i = 1; i <= 9; i++) {
        digits.push(i);
    }
    let board;
    if (currentDifficulty == 'easy') {
        board = easyBoard;
    } else if (currentDifficulty == 'medium') {
        board = mediumBoard;
    } else if (currentDifficulty == 'hard') {
        board = hardBoard;
    }
    res.json({ board, digits });
});

app.get('/solution', (req, res) => {
    let solution;
    if (currentDifficulty == 'easy') {
        solution = easySolution;
    } else if (currentDifficulty == 'medium') {
        solution = mediumSolution;
    } else if (currentDifficulty == 'hard') {
        solution = hardSolution;
    }
    res.json({ solution });
});

app.get('/blocks', (req, res) => {
    const blocks = {
        b1: ["0-0", "0-1", "0-2", "1-0", "1-1", "1-2", "2-0", "2-1", "2-2"],
        b2: ["0-3", "0-4", "0-5", "1-3", "1-4", "1-5", "2-3", "2-4", "2-5"],
        b3: ["0-6", "0-7", "0-8", "1-6", "1-7", "1-8", "2-6", "2-7", "2-8"],
        b4: ["3-0", "3-1", "3-2", "4-0", "4-1", "4-2", "5-0", "5-1", "5-2"],
        b5: ["3-3", "3-4", "3-5", "4-3", "4-4", "4-5", "5-3", "5-4", "5-5"],
        b6: ["3-6", "3-7", "3-8", "4-6", "4-7", "4-8", "5-6", "5-7", "5-8"],
        b7: ["6-0", "6-1", "6-2", "7-0", "7-1", "7-2", "8-0", "8-1", "8-2"],
        b8: ["6-3", "6-4", "6-5", "7-3", "7-4", "7-5", "8-3", "8-4", "8-5"],
        b9: ["6-6", "6-7", "6-8", "7-6", "7-7", "7-8", "8-6", "8-7", "8-8"],
    };
    res.json({ blocks });
});   

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
