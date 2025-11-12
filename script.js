(function () {
  const form = document.getElementById("form");
  const input = document.getElementById("stolica");
  const answerDiv = document.getElementById("answer");
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    fetch(`https://restcountries.com/v3.1/capital/${input.value}`)
      .then((response ) => response.json())
      .then((data) => {
        let tabela = `<th>Name</th><th>Capital</th><th>Population</th><th>Region</th><th>Subregion</th>`;
        const country = data[0];
        tabela += `<tr><td>${country.name.common}</td><td>${country.capital[0]}</td><td>${country.population}</td><td>${country.region}</td><td>${country.subregion}</td></tr>`;
        answerDiv.innerHTML = `<table border="1">${tabela}</table>`;
      })
  });
})();
