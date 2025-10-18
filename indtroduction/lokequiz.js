const questions = [
    {
        'que': 'What does CSS stand for?',
        'a': "HyperText Markup Language",
        'b': "Cascading Style Sheets",
        'c': "JavaScript Object Notation",
        'd': "Helicopters Terminals Motorboats Lamborghinis",
        'correct': "b"
    },
    {
        "que": "Which of the following is a markup language?",
        'a': 'HTML',
        'b': 'CSS',
        'c': 'JavaScript',
        'd': 'PHP',
        'correct': "a"
    },
    {
        'que': "What year was JavaScript launched?",
        'a': '1996',
        'b': '1995',
        'c': '1994',
        'd': "None of the above",
        'correct': "b"
    },
    {
        'que': 'What does CSS stand for?',
        'a': "HyperText Markup Language",
        'b': "Cascading Style Sheets",
        'c': "JavaScript Object Notation",
        'd': "Helicopters Terminals Motorboats Lamborghinis",
        'correct': "b"
    },
    {
        "que": "Which of the following is a markup language?",
        'a': 'HTML',
        'b': 'CSS',
        'c': 'JavaScript',
        'd': 'PHP',
        'correct': "a"
    },
    {
        'que': "What year was JavaScript launched?",
        'a': '1996',
        'b': '1995',
        'c': '1994',
        'd': "None of the above",
        'correct': "b"
    },
    {
        'que': 'What does CSS stand for?',
        'a': "HyperText Markup Language",
        'b': "Cascading Style Sheets",
        'c': "JavaScript Object Notation",
        'd': "Helicopters Terminals Motorboats Lamborghinis",
        'correct': "b"
    },
    {
        "que": "Which of the following is a markup language?",
        'a': 'HTML',
        'b': 'CSS',
        'c': 'JavaScript',
        'd': 'PHP',
        'correct': "a"
    },
    {
        'que': "What year was JavaScript launched?",
        'a': '1996',
        'b': '1995',
        'c': '1994',
        'd': "None of the above",
        'correct': "b"
    },
    {
        'que': 'What does CSS stand for?',
        'a': "HyperText Markup Language",
        'b': "Cascading Style Sheets",
        'c': "JavaScript Object Notation",
        'd': "Helicopters Terminals Motorboats Lamborghinis",
        'correct': "b"
    },
    {
        "que": "Which of the following is a markup language?",
        'a': 'HTML',
        'b': 'CSS',
        'c': 'JavaScript',
        'd': 'PHP',
        'correct': "a"
    },
    {
        'que': "What year was JavaScript launched?",
        'a': '1996',
        'b': '1995',
        'c': '1994',
        'd': "None of the above",
        'correct': "b"
    },
    {
        'que': 'What does CSS stand for?',
        'a': "HyperText Markup Language",
        'b': "Cascading Style Sheets",
        'c': "JavaScript Object Notation",
        'd': "Helicopters Terminals Motorboats Lamborghinis",
        'correct': "b"
    },
    {
        "que": "Which of the following is a markup language?",
        'a': 'HTML',
        'b': 'CSS',
        'c': 'JavaScript',
        'd': 'PHP',
        'correct': "a"
    },
    {
        'que': "What year was JavaScript launched?",
        'a': '1996',
        'b': '1995',
        'c': '1994',
        'd': "None of the above",
        'correct': "b"
    },
    {
        "que": "Which of the following is a markup language?",
        'a': 'HTML',
        'b': 'CSS',
        'c': 'JavaScript',
        'd': 'PHP',
        'correct': "a"
    },
    {
        'que': "What year was JavaScript launched?",
        'a': '1996',
        'b': '1995',
        'c': '1994',
        'd': "None of the above",
        'correct': "b"
    },
    {
        'que': 'What does CSS stand for?',
        'a': "HyperText Markup Language",
        'b': "Cascading Style Sheets",
        'c': "JavaScript Object Notation",
        'd': "Helicopters Terminals Motorboats Lamborghinis",
        'correct': "b"
    },
    {
        "que": "Which of the following is a markup language?",
        'a': 'HTML',
        'b': 'CSS',
        'c': 'JavaScript',
        'd': 'PHP',
        'correct': "a"
    },
    {
        'que': "What year was JavaScript launched?",
        'a': '1996',
        'b': '1995',
        'c': '1994',
        'd': "None of the above",
        'correct': "b"
    }
];

let index = 0;
let total = questions.length;
let right = 0, wrong = 0;

const image = document.querySelector(".image img")
const quesBox = document.getElementById("quesBox");
const optionInputs = document.querySelectorAll(".options");
const response = document.querySelectorAll(".big-radio");

document.getElementById("loadQuestionBtn").addEventListener("click", () => {
    response.forEach((input, idx) => {
        if (input.checked) {
            const selectedNumber = idx + 1;
            if (selectedNumber > 0 && selectedNumber <= total) {
                const data = questions[selectedNumber - 1];
                loadimage(index);
                quesBox.innerText = `${selectedNumber}. ${data.que}`;
                optionInputs[0].nextElementSibling.innerText = data.a;
                optionInputs[1].nextElementSibling.innerText = data.b;
                optionInputs[2].nextElementSibling.innerText = data.c;
                optionInputs[3].nextElementSibling.innerText = data.d;
                index = selectedNumber - 1; // Update index
            }
        }
    });
});

const loadimage = (index) =>{
    image.src = `loke${index}.jpg`;
}

const loadQuestion = () => {
    if (index === total) {
        endQuiz();
        return;
    }
    reset();
    const data = questions[index];
    quesBox.innerText = `${index + 1}. ${data.que}`;
    optionInputs[0].nextElementSibling.innerText = data.a;
    optionInputs[1].nextElementSibling.innerText = data.b;
    optionInputs[2].nextElementSibling.innerText = data.c;
    optionInputs[3].nextElementSibling.innerText = data.d;
    loadimage(index);
};

const submitQuiz = () => {
    const data = questions[index];
    const ans = getAnswer();
    if (ans === null) {
        alert("Please select an option before submitting");
        return;
    }

    if (ans === data.correct) {
        right++;
    } else {
        wrong++;
    }
    index++;
    loadQuestion();
};

const getAnswer = () => {
    let answer = null;
    optionInputs.forEach((input) => {
        if (input.checked) {
            answer = input.value;
        }
    });
    return answer;
};

const reset = () => {
    optionInputs.forEach((input) => {
        input.checked = false;
    });
};

const endQuiz = () => {
    document.getElementById("box").innerHTML =
        `<h3>Thank you for playing the quiz</h3>
         <h2>${right} / ${total} are correct</h2>`;
};

// Initial call
loadQuestion();

// Attach event listener to the submit button
document.getElementById("submitBtn").addEventListener("click", submitQuiz);
