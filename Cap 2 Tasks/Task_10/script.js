

body {
    font-family: Arial, sans-serif;
    background-color: #eef2f7;
    margin: 0;
    padding: 20px;
}

.container {
    background-color: white;
    width: 75%;
    margin: auto;
    padding: 25px;
    border: 1px solid gray;
    border-radius: 10px;
}

h1 {
    text-align: center;
    color: darkblue;
    font-size: 28px;
}

h2 {
    color: darkgreen;
}

.section {
    margin-top: 20px;
    padding: 15px;
    border: 1px solid lightgray;
    border-radius: 8px;
}

label {
    display: block;
    margin-top: 12px;
    font-weight: bold;
}

input[type="text"],
input[type="number"],
select {
    width: 95%;
    padding: 10px;
    margin-top: 5px;
    border: 1px solid gray;
    border-radius: 5px;
}

.options {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    align-items: center;
}

.options label {
    display: flex;
    align-items: center;
    gap: 5px;
}

button {
    background-color: darkblue;
    color: white;
    padding: 12px 20px;
    border: none;
    border-radius: 5px;
    margin-top: 20px;
    cursor: pointer;
}

button:hover {
    background-color: green;
}

input:hover, select:hover {
    border-color: darkblue;
}

#result {
    margin-top: 20px;
    padding: 15px;
    background-color: #e8f5e9;
    border-radius: 8px;
    line-height: 1.8;
}

@media (max-width: 600px) {
    .container {
        width: 90%;
        padding: 12px;
    }

    .options {
        flex-direction: column;
        align-items: flex-start;
    }
}
