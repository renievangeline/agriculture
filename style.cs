body {
  font-family: Arial, sans-serif;
  margin: 0;
  padding: 0;
  background: #f0f8f5;
  color: #333;
}

header {
  text-align: center;
  background: #2e8b57;
  color: white;
  padding: 20px;
}

main {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  padding: 20px;
}

.card {
  background: white;
  padding: 15px;
  border-radius: 10px;
  box-shadow: 0px 2px 5px rgba(0,0,0,0.2);
}

button {
  background: #2e8b57;
  color: white;
  border: none;
  padding: 10px;
  margin-top: 10px;
  border-radius: 5px;
  cursor: pointer;
}

button:hover {
  background: #256d47;
}

#preview img {
  max-width: 100%;
  margin-top: 10px;
  border-radius: 8px;
}
